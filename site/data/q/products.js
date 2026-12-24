// Quiz questions, primary topic Other employers' products. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "pa-01",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Outreach. A rep says a prospect stopped getting the remaining four steps of a sequence two days after enrollment. The prospect record shows the state `Finished (Replied)`. What happened?",
    "o": [
      "The sequence was disabled by an admin, so all prospects stopped",
      "The mailbox hit its weekly sending cap and the steps are queued",
      "The prospect replied to a mailing or answered a sequenced call, so Outreach stopped advancing them",
      "The prospect clicked the unsubscribe link in the second email, and Outreach removed them from every sequence"
    ],
    "a": [
      2
    ],
    "e": "In Outreach a reply to a sequence mailing, or an answered sequenced call, moves the prospect to Finished (Replied), and the prospect no longer advances through the steps. This is the intended behavior: the rep now follows up by hand instead of sending more automated touches.",
    "w": [
      "A disabled sequence or step shows the state Disabled, not a Finished state.",
      "A sending limit leaves prospects waiting to send; it does not mark them Finished.",
      "",
      "An unsubscribe produces the Opted-Out state, which is a different label."
    ],
    "s": "https://support.outreach.io/support/solutions/articles/159000426253",
    "from": [
      "solutions-prep:pa-01"
    ]
  },
  {
    "id": "pa-02",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Outreach and Salesforce. You download the sync errors CSV during onboarding. Most rows say a picklist value is not allowed, and each row references an external type and an external ID. Where did these errors happen?",
    "o": [
      "On inbound sync, when Outreach tried to bring Salesforce records in",
      "On outbound sync, when Outreach tried to push changes to Salesforce",
      "In the Outreach API, when a customer script called it with a bad token",
      "In the mailbox sync, when Outreach logged email activity"
    ],
    "a": [
      0
    ],
    "e": "Outreach labels sync errors by direction: an external type and ID means the error came from inbound sync, from the CRM into Outreach. An internal type and ID means outbound sync, from Outreach to the CRM. Picklist errors often follow a picklist or status change in the CRM that the Outreach fields were not updated to match.",
    "w": [
      "",
      "Outbound errors reference the internal Outreach type and ID, not the external one.",
      "The sync errors file lists CRM sync errors, not API authentication failures.",
      "Mailbox sync problems show up on mailings and mailbox settings, not in the CRM sync errors file."
    ],
    "s": "https://support.outreach.io/support/solutions/articles/159000426524-auditing-crm-sync-errors",
    "from": [
      "solutions-prep:pa-02"
    ]
  },
  {
    "id": "pa-03",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Outreach. A rep set their mailbox to send at most 75 bulk emails per day from Outreach. The org limit set by the admin is 50. The rep asks why only 50 went out today. What is the correct answer?",
    "o": [
      "The rep's setting takes effect from the next week only",
      "Outreach takes the average of the two limits, about 62, and the rest of today's emails go out tonight",
      "The weekly cap of 5,000 emails per mailbox was reached",
      "A user limit cannot exceed the org limit, so Outreach throttles the rep to 50"
    ],
    "a": [
      3
    ],
    "e": "In Outreach the admin org limit is a ceiling. A user can set a lower daily limit but not a higher one, so a user value of 75 with an org value of 50 is throttled to 50. To send more, an admin must raise the org limit.",
    "w": [
      "The setting is not delayed; the org ceiling applies at once.",
      "Outreach does not average the limits; the lower org value wins.",
      "Fifty emails a day is far below the 5,000 per week per mailbox cap.",
      ""
    ],
    "s": "https://support.outreach.io/support/solutions/articles/159000426349",
    "from": [
      "solutions-prep:pa-03"
    ]
  },
  {
    "id": "pa-04",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Outreach onboarding. The customer's Salesforce admin wants to connect Outreach using a user that has a Salesforce Integration license, to save a full seat. What should you tell them?",
    "o": [
      "That works, as long as the user also has the Modify All Data permission and is allowed to log in from the Outreach servers",
      "The user needs a full Salesforce license, because the Integration license lacks access to objects that Outreach needs",
      "That works for the first sync, and the user can get a full license after the rollout",
      "The license does not matter because Outreach installs as an Apex application"
    ],
    "a": [
      1
    ],
    "e": "Outreach connects to Salesforce over OAuth and REST API calls made as the authorizing user. Outreach documents that this user needs a full Salesforce user license, because the Salesforce Integration license does not have access to the required objects (as of December 2026). The profile also needs API Enabled and field-level security on every mapped field.",
    "w": [
      "Adding a permission does not give the Integration license access to the required objects.",
      "",
      "The Integration license lacks access to objects that Outreach needs from the start.",
      "Outreach states it is not an Apex application; it uses OAuth and the REST API."
    ],
    "s": "https://support.outreach.io/support/solutions/articles/159000426014",
    "from": [
      "solutions-prep:pa-04"
    ]
  },
  {
    "id": "pa-05",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Outreach API. A customer's webhook receiver returned HTTP 500 for 20 minutes during a deploy. They ask whether Outreach will resend those `sequenceState` events. What is the right answer?",
    "o": [
      "Yes, Outreach tries any 5xx response again with growing pauses for 24 hours, so the events will arrive without any work on their side",
      "Yes, but only if the webhook was created with `payloadVersion: 2`",
      "No, Outreach does not retry on HTTP status codes, so the customer should re-read the changed records through the API",
      "No, and the changes from those 20 minutes cannot be recovered"
    ],
    "a": [
      2
    ],
    "e": "Outreach does not retry a webhook delivery when the receiver returns a status code such as 500 or 429. It retries only on network failures, with 4 attempts in all, one second apart. A receiver that was down must catch up by reading the affected records through the REST API.",
    "w": [
      "There is no status code retry, so nothing is resent after a 500.",
      "Payload version 2 adds the values before the change; it does not change retries.",
      "",
      "The records still hold those changes, so reading them through the REST API fills the gap."
    ],
    "s": "https://developers.outreach.io/api/webhooks/",
    "from": [
      "solutions-prep:pa-05"
    ]
  },
  {
    "id": "pa-06",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Outreach onboarding. A customer's sales ops lead wants to invite all 80 reps on day one and build profiles and rulesets after that. Later, they want to reuse a departing rep's seat for a new hire. Which advice matches Outreach's admin guide?",
    "o": [
      "Invite users early so they can test, and rename the departing rep's user for the new hire",
      "Invite users only after the platform is configured, and lock a departing user's seat instead of reusing it",
      "Delete the departing rep's user so the seat returns to the pool",
      "Invite all users first, because a profile or a ruleset can only be assigned to a person who has signed in at least once"
    ],
    "a": [
      1
    ],
    "e": "Outreach's getting started guide says to invite users only after the platform is fully configured. Users cannot be deleted, so the guide says to lock a seat when someone leaves and never reuse a seat for a new person, because the old user's activity and records stay tied to it.",
    "w": [
      "Reusing a seat mixes the old rep's history with the new hire's, which the guide says never to do.",
      "",
      "Outreach users cannot be deleted.",
      "Profiles are set up during configuration and do not depend on users having signed in."
    ],
    "s": "https://support.outreach.io/support/solutions/articles/159000425584-getting-started-guide-for-outreach-admins",
    "from": [
      "solutions-prep:pa-06"
    ]
  },
  {
    "id": "pa-07",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Affirm. A furniture merchant authorized an Affirm order and tried to capture it 40 days later when the item shipped. The capture failed and the transaction now shows `voided`. What most likely happened?",
    "o": [
      "The authorization expired, because by default it expires 30 days after authorization",
      "The customer cancelled the loan from the Affirm app",
      "The merchant used the sandbox private key on the live API",
      "Affirm voids any order over $5,000 that is not captured within a week"
    ],
    "a": [
      0
    ],
    "e": "An Affirm authorization expires after 30 days by default, and an expired authorization shows as voided, with no further actions allowed. Merchants with long fulfillment times should agree a longer authorization window with Affirm or capture within the window.",
    "w": [
      "",
      "Nothing in the case points to a customer action; the timing matches the default expiry.",
      "A key from the wrong environment fails the request; it does not move a live transaction to voided.",
      "Affirm documents no such amount rule; the documented default window is 30 days."
    ],
    "s": "https://docs.affirm.com/developers/docs/transaction-states",
    "from": [
      "solutions-prep:pa-07"
    ]
  },
  {
    "id": "pa-08",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Affirm. A customer cancels an order before it ships. The transaction is `authorized` and not captured. The merchant's developer calls the refund endpoint and gets an error. What should they call instead?",
    "o": [
      "Capture first, then refund the full amount the same day",
      "Update, setting the order amount to zero",
      "Read, then wait for the authorization to expire on its own",
      "Void, which cancels an uncaptured loan"
    ],
    "a": [
      3
    ],
    "e": "Affirm refunds apply to captured transactions. An authorized but uncaptured transaction is cancelled with void, which permanently cancels the loan and notifies the customer. Affirm can only void uncaptured loans.",
    "w": [
      "Capturing pays the merchant and starts the loan for an order that will not ship, then needs a refund; void is the direct action.",
      "Update changes fulfillment or order details such as `order_id`; it does not cancel a loan.",
      "Waiting leaves the customer with an open authorization for up to 30 days.",
      ""
    ],
    "s": "https://docs.affirm.com/developers/docs/read-void-refund-and-update-transactions",
    "from": [
      "solutions-prep:pa-08"
    ]
  },
  {
    "id": "pa-09",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Affirm. A $500 order was authorized. The merchant captured $300 when the first box shipped. The second item is now discontinued and will never ship. What should the merchant do with the remaining $200?",
    "o": [
      "Refund $200 against the $300 already captured",
      "Capture the $200 anyway and refund it later",
      "Void the uncaptured remainder within the authorization window",
      "Create a second checkout for the $200 and then void it"
    ],
    "a": [
      2
    ],
    "e": "With split capture, each capture sends an `amount`, and the total of all captures cannot exceed the authorized amount. Funds that will never be captured are released with void, inside the authorization window. Refund is for money that was already captured.",
    "w": [
      "A refund takes back captured money, so the customer would lose credit for items they received.",
      "Capturing and then refunding moves money twice for no reason and is not the documented path.",
      "",
      "A new checkout creates a new loan; it does not release the old authorization."
    ],
    "s": "https://docs.affirm.com/developers/docs/split-capture-transactions",
    "from": [
      "solutions-prep:pa-09"
    ]
  },
  {
    "id": "pa-10",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Affirm. A merchant went live yesterday. Promotional messaging works on their staging site but shows nothing in production, and live checkouts fail. Their production page loads Affirm.js with the same public key used in staging. What is the likely cause?",
    "o": [
      "The private key is missing. It has to be in the page next to the public key, so that Affirm.js can sign the live requests",
      "Sandbox keys do not work in production, so the page needs the live public key and the production script",
      "Promotional messaging only renders after the first live transaction is captured",
      "Affirm.js must be loaded at the end of the body, not in the head"
    ],
    "a": [
      1
    ],
    "e": "Affirm issues separate public and private keys for sandbox and for production, and objects in one environment cannot be used from the other. Going live means swapping in the live public key and the production Affirm.js script URL.",
    "w": [
      "The private key must stay on the merchant's server and never be placed in a web page.",
      "",
      "Messaging does not depend on past transactions.",
      "Affirm's setup guide places the Affirm.js snippet in the head of the page."
    ],
    "s": "https://docs.affirm.com/developers/docs/api-keys",
    "from": [
      "solutions-prep:pa-10"
    ]
  },
  {
    "id": "pa-11",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Affirm. A merchant's webhook endpoint was down for an hour. They ask Affirm Merchant Help to resend the checkout events from that hour. What should you tell them?",
    "o": [
      "Affirm does not resend webhook events, so they should read the transactions through the API to update their system",
      "Affirm resends events automatically once the endpoint returns 200",
      "The events from that hour are lost, so the merchant must cancel those orders and ask each shopper to check out again",
      "Events are queued for 5 minutes and then resent once"
    ],
    "a": [
      0
    ],
    "e": "Affirm states that it does not currently resend webhook events or retry delivery when an endpoint misses them. The merchant can call the Read Transaction API with each transaction ID to fetch the current status and fill the gap.",
    "w": [
      "",
      "There is no automatic resend; a later 200 does not bring back missed events.",
      "A missed webhook cancels nothing at Affirm. Reading each transaction through the API shows its current status.",
      "The 5 minute figure is the suggested age limit for rejecting old signed requests, not a resend queue."
    ],
    "s": "https://docs.affirm.com/developers/docs/webhook-best-practices",
    "from": [
      "solutions-prep:pa-11"
    ]
  },
  {
    "id": "pa-12",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "Affirm. A shopper on a 12-month plan says the merchant refunded one $80 item, but their next monthly payment did not go down. The transaction shows `partially_refunded`. What do you explain?",
    "o": [
      "The refund failed and the merchant must issue it again",
      "The refund reaches the loan only after the merchant has downloaded the next settlement report and confirmed the amount in it",
      "The merchant must void the refunded amount before the payment changes",
      "A partial refund is applied to the final month or months of the loan, so the next payment can stay the same"
    ],
    "a": [
      3
    ],
    "e": "Affirm applies a partial refund to the end of the loan, deducting it from the final month or months, so the near-term payment amount may not change. The `partially_refunded` state confirms the refund went through and the loan still has a positive balance.",
    "w": [
      "The `partially_refunded` state shows the refund succeeded.",
      "Downloading a report does not change the customer's loan.",
      "Void only applies to uncaptured amounts, and this money was already captured.",
      ""
    ],
    "s": "https://docs.affirm.com/payments/docs/checkout-status-definitions",
    "from": [
      "solutions-prep:pa-12"
    ]
  },
  {
    "id": "pb-01",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Ramp customer on NetSuite asks how a $480 Ramp card purchase at an airline will appear in NetSuite after the sync. What does Ramp create?",
    "o": [
      "A vendor bill for the airline, left open in accounts payable",
      "A credit card transaction on the Ramp card account, coded with the expense account and department chosen in Ramp",
      "One journal entry per day that totals all card spend",
      "An expense report for the cardholder that waits for the supervisor's approval and is then paid back with the next payroll run"
    ],
    "a": [
      1
    ],
    "e": "Ramp syncs card transactions to NetSuite as credit card transactions. The card account is the liability side, and each expense line carries the GL account and classifications coded in Ramp. Bills are for amounts owed to a vendor and paid later, which is not how card spend works.",
    "w": [
      "Ramp uses vendor bills for reimbursements and Bill Pay bills, not for card spend.",
      "",
      "Ramp uses journal entries for accruals and some transfers, not for each card purchase.",
      "Ramp does not create NetSuite expense reports; the card already paid the merchant."
    ],
    "s": "https://support.ramp.com/netsuite-overview",
    "from": [
      "solutions-prep:pb-01"
    ]
  },
  {
    "id": "pb-02",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A finance lead at a Ramp customer expects employee reimbursements to arrive in NetSuite as expense reports. Ramp pays the reimbursement by ACH. What does Ramp actually create in NetSuite?",
    "o": [
      "An expense report with the employee as the submitter, which is closed on the day when the ACH payment arrives",
      "A journal entry from the expense account to the bank account",
      "A vendor bill with the employee set up as a vendor, plus a bill payment that marks the bill paid",
      "A credit card transaction against the employee's personal card"
    ],
    "a": [
      2
    ],
    "e": "Ramp syncs reimbursements as vendor bills, and by default the vendor is the employee, named like `Jane Doe Ramp`. When Ramp pays by ACH, it also syncs a bill payment, so the bill shows as paid. Say this at kickoff so the customer does not build reports on the expense report record.",
    "w": [
      "NetSuite has an expense report record, but Ramp does not use it for reimbursements.",
      "A journal entry would skip accounts payable and the vendor record, which Ramp uses.",
      "",
      "A reimbursement pays back personal spend; Ramp does not book the personal card as a NetSuite card account."
    ],
    "s": "https://support.ramp.com/netsuite-overview",
    "from": [
      "solutions-prep:pb-02"
    ]
  },
  {
    "id": "pb-03",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Ramp customer uses NetSuite OneWorld with a US and a UK subsidiary. US card transactions sync fine. UK transactions fail with an error that the account (internal ID 412) is not a valid selection in NetSuite. The account is active. What should you check first?",
    "o": [
      "Whether account 412 lists the UK subsidiary in its Subsidiaries section",
      "Whether the integration token has expired",
      "Whether the UK accounting period is locked for accounts payable",
      "Whether the person who connected NetSuite still has the Administrator role"
    ],
    "a": [
      0
    ],
    "e": "Ramp's article says the account's Subsidiaries section must include the subsidiary used by the Ramp entity. It lists an account not set up for that subsidiary as a cause of this error, next to deleted, inactive, summary, and accounts receivable accounts. Add the UK subsidiary to the account, or pick a different default account for the UK entity.",
    "w": [
      "",
      "A token problem breaks the whole connection, so US transactions would fail too.",
      "A period problem returns a closed period error, not an invalid account selection.",
      "A user or role problem breaks the connection for every entity, not one account on one entity."
    ],
    "s": "https://support.ramp.com/netsuite-sync-error-invalid-field-value",
    "from": [
      "solutions-prep:pb-03"
    ]
  },
  {
    "id": "pb-04",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Ramp bill synced to NetSuite in March. In April the AP clerk edits the bill in Ramp, and the resync fails with \"The G/L impact of a transaction in a closed period cannot be changed.\" March is closed in NetSuite. What fixes this so the edit still flows from Ramp?",
    "o": [
      "Change the bill's accounting date in Ramp to April and retry",
      "Give the integration role the Override Period Restrictions permission",
      "Click Mark as synced in Ramp so the change goes through",
      "Reopen March in NetSuite, retry the sync in Ramp, then close the period again"
    ],
    "a": [
      3
    ],
    "e": "No one can make general ledger changes in a closed NetSuite period until it is reopened. Ramp's fix is to reopen the period, retry the sync, and close the period again; reopening a period also reopens the closed periods after it. Changing the accounting date in Ramp does not move the posting period of a bill that already synced.",
    "w": [
      "For a bill that already synced, a new accounting date in Ramp does not change its NetSuite posting period.",
      "Override Period Restrictions lets a user post in a locked period, not a closed one.",
      "Mark as synced stops Ramp from syncing the bill and its future changes, so the edit never reaches NetSuite.",
      ""
    ],
    "s": "https://support.ramp.com/netsuite-sync-error-blocked-a-change-in-a-closed-accounting-period",
    "from": [
      "solutions-prep:pb-04"
    ]
  },
  {
    "id": "pb-05",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "During a Ramp and NetSuite implementation, bills sync but every bill payment fails with \"You need a higher level of the 'Transactions -> Pay Bills' permission to access this page.\" What is the fix?",
    "o": [
      "Regenerate the consumer key and secret on the integration record",
      "Set Transactions > Pay Bills to Edit on the NetSuite role that Ramp syncs with, then retry",
      "Turn on SOAP web services under Enable Features",
      "Clear the Mandatory box for the payment fields on the bill payment form"
    ],
    "a": [
      1
    ],
    "e": "NetSuite permissions have levels (View, Create, Edit, Full), and each level adds to the one before. Ramp's article says the role used for the sync needs Edit on Transactions > Pay Bills, so raise that level on the role and retry the payment. Bills already sync, which shows the connection itself works.",
    "w": [
      "New credentials do not change what the role is allowed to do.",
      "",
      "Web services are already on, since bills sync through the same connection.",
      "A missing field error names a field; this message names a permission."
    ],
    "s": "https://support.ramp.com/netsuite-sync-error-permission-violation-you-need-a-higher-level-of-the-transactions-pay-bills-permission-to-access-this-page-please-contact-your-account-administrator",
    "from": [
      "solutions-prep:pb-05"
    ]
  },
  {
    "id": "pb-06",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Rescale customer's structural job on a General Purpose coretype ends with exit code `137`, and Cluster Metrics showed average free memory near zero just before it stopped. What do you recommend?",
    "o": [
      "Resubmit with a longer walltime, so that the solver has time to finish before it is stopped",
      "Resubmit on On-Demand Economy so retries cost less",
      "Resubmit on a coretype with more memory per core, or reduce the model size",
      "Add `chmod +x` to the start of the command"
    ],
    "a": [
      2
    ],
    "e": "Exit code 137 means the process was killed with SIGKILL, and Rescale says that is almost always out of memory. With free memory near zero, the fix is more memory per core, such as a Large Memory coretype, or a smaller model. Read the code together with Cluster Metrics before you change anything else.",
    "w": [
      "A walltime stop is not a memory kill, and more time adds no memory.",
      "Economy priority changes interruption risk and price, not memory.",
      "",
      "`chmod +x` fixes exit code 126, a script without execute permission."
    ],
    "s": "https://docs.rescale.com/jobs/monitoring-status/exit-codes",
    "from": [
      "solutions-prep:pb-06"
    ]
  },
  {
    "id": "pb-07",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Rescale customer wants to cut cost on a 30-hour CFD run that now uses On-Demand Priority. The solver setup writes no checkpoints. They ask about On-Demand Economy (ODE). What do you tell them?",
    "o": [
      "Keep it on On-Demand Priority: ODE capacity can be reclaimed mid-run, and without checkpoints each restart begins from zero",
      "Move it to ODE: when the capacity is reclaimed, Rescale saves the state of the solver and goes on later at the same time step",
      "Move it to ODE and raise the walltime so interruptions do not count",
      "Keep it on On-Demand Priority only if the job uses more than one node"
    ],
    "a": [
      0
    ],
    "e": "ODE runs on interruptible capacity at a lower rate. When the cloud provider reclaims a machine, Rescale requeues the job, and the application restarts from the beginning, or from a checkpoint if one exists. Rescale suggests ODE for short jobs or for long jobs that checkpoint, so turn on solver checkpoints before you consider it.",
    "w": [
      "",
      "Rescale requeues and restarts the application; it does not keep the running process.",
      "Walltime is a stop limit; it does not protect a job from interruption.",
      "Node count does not decide it; job length and checkpointing do."
    ],
    "s": "https://docs.rescale.com/jobs/priority",
    "from": [
      "solutions-prep:pb-07"
    ]
  },
  {
    "id": "pb-08",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Rescale job that uses the customer's own license fails, and `process_output.log` shows \"License Server UP; Vendor Daemon Down\". What does this tell you?",
    "o": [
      "The job used On-Demand Licensing, and the customer has no credit left",
      "A firewall blocks every connection from Rescale to the license server, so the customer's network team must open a port",
      "The coretype has too few cores for the license",
      "The license server answered, but its vendor daemon is not running, so the customer's license admin must start it"
    ],
    "a": [
      3
    ],
    "e": "The message separates two parts: the license server itself answered, but the vendor daemon on it is not running. That is a problem on the customer's license server, not on Rescale hardware, so the customer's license admin must start the daemon. Rescale notes that checkout errors usually appear near the top of `process_output.log`.",
    "w": [
      "The job used the customer's own license server, so On-Demand Licensing is not involved.",
      "If a firewall blocked the server, the log could not report the server as up.",
      "Core count does not stop a vendor daemon from running.",
      ""
    ],
    "s": "https://docs.rescale.com/jobs/troubleshooting/",
    "from": [
      "solutions-prep:pb-08"
    ]
  },
  {
    "id": "pb-09",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A new Rescale user uploads `case.zip`, which holds a folder `case/` with the input deck and `run.sh`. The command is `./run.sh`. The job ends almost at once with exit code `127`. What is the most likely fix?",
    "o": [
      "Pick a coretype with more local disk",
      "Change the command to `cd case && ./run.sh`",
      "Increase the walltime",
      "Switch to the newest software version"
    ],
    "a": [
      1
    ],
    "e": "Rescale extracts the archive into the working directory, so the script sits in `case/`, not at the top level. Exit code 127 means command not found, and paths in the command are relative to the archive contents. Add `cd case &&` or repackage with the files at the top level.",
    "w": [
      "A full disk reports \"No space left on device\", not command not found.",
      "",
      "The job ended at once; it did not run out of time.",
      "A new version does not move the script into the working directory."
    ],
    "s": "https://docs.rescale.com/jobs/troubleshooting/",
    "from": [
      "solutions-prep:pb-09"
    ]
  },
  {
    "id": "pb-10",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Rescale customer sets walltime to 4 hours on a job that may need 6, because they think a longer walltime costs more. What do you explain?",
    "o": [
      "Walltime is a reservation, so 4 hours is the right way to control spend",
      "The job pauses at 4 hours and waits. The customer gets a message, and can then approve two more hours or end the job there",
      "Billing covers only the time used. At 4 hours the job is stopped and loses unsaved progress, so set a higher walltime",
      "Walltime applies only to workstations, not to batch jobs"
    ],
    "a": [
      2
    ],
    "e": "Rescale calls walltime a failsafe, not a reservation: it stops a job that would otherwise run forever. You pay for the time the job uses, so a longer walltime adds no cost by itself. A job that hits its walltime is stopped mid-run, which wastes the hours already spent; use budgets to cap spend.",
    "w": [
      "Rescale says walltime is not a reservation; budgets are the spending control.",
      "Rescale stops the job at walltime; it does not pause it.",
      "",
      "Walltime is one of the basic hardware settings of every batch job."
    ],
    "s": "https://docs.rescale.com/jobs/create",
    "from": [
      "solutions-prep:pb-10"
    ]
  },
  {
    "id": "pb-11",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "At Schneider Electric, an SAP S/4HANA sales order for a strategic account cannot be delivered: \"Order blocked for delivery as a result of credit check.\" The credit team raised the customer's limit this morning, but the order is still blocked. What is the likely reason and next step?",
    "o": [
      "The credit decision for the order is still Blocked; ask the credit team to release it, because a new limit does not re-evaluate the order",
      "The order is incomplete; open the incompletion log",
      "The material is out of stock; run backorder processing",
      "The order type sets a delivery block for strategic accounts; ask the sales office to take it out of the order header, and then run the delivery again"
    ],
    "a": [
      0
    ],
    "e": "When the credit check fails, S/4HANA records a documented credit decision (DCD), and the DCD then controls credit approval. SAP states that later changes to the credit limit, exposure, or segment do not update an existing DCD, so the block stays until someone releases the DCD in the Manage Documented Credit Decisions app. Order management raises it with the credit team rather than editing the order.",
    "w": [
      "",
      "An incomplete order lists missing fields; it does not show a credit check message.",
      "Stock affects confirmed quantities, not a credit block.",
      "The message names the credit check. A block that comes from the order type would not mention it."
    ],
    "s": "https://userapps.support.sap.com/sap/support/knowledge/en/3743394",
    "from": [
      "solutions-prep:pb-11"
    ]
  },
  {
    "id": "pb-12",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Schneider Electric EOEM customer orders 200 units with a requested delivery date of 10 June. In SAP the item's schedule line shows 200 confirmed for 24 June. What does this mean?",
    "o": [
      "The order is incomplete and will ship on 10 June once completed",
      "The customer receives 200 on 10 June, and 24 June is the invoice date",
      "A billing block delays the shipment by 2 weeks",
      "The availability check could not confirm 10 June, and 24 June is the date SAP can commit for the full quantity"
    ],
    "a": [
      3
    ],
    "e": "The availability check (ATP) compares the requested quantity and date with the quantity available to promise. If it can confirm the request, the schedule line is confirmed for the requested date; if not, SAP proposes what it can confirm, here the full quantity two weeks later. The confirmed date is the commitment to share with the customer.",
    "w": [
      "An incomplete order shows entries in the incompletion log, not a later confirmed date.",
      "Schedule lines hold delivery dates and quantities, not invoice dates.",
      "A billing block stops invoicing, not shipping.",
      ""
    ],
    "s": "https://learning.sap.com/courses/exploring-aatp-in-sap-s-4hana/getting-a-functional-overview-of-aatp",
    "from": [
      "solutions-prep:pb-12"
    ]
  },
  {
    "id": "pb-13",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Schneider Electric strategic account says its last invoice charged list price instead of the agreed contract price on one line. In SAP, what is the usual way to credit the difference?",
    "o": [
      "Cancel the delivery and the invoice, and ship the goods again with a new order at the contract price, so that all documents match",
      "Create a credit memo request with reference to the invoice; it stays blocked for billing until somebody responsible releases it",
      "Edit the price directly on the posted invoice",
      "Create a return order so the customer sends the goods back"
    ],
    "a": [
      1
    ],
    "e": "Complaints about billed amounts use a credit memo request, or an invoice correction request, created with reference to the billing document. These requests are usually blocked for billing when created, and removing the block releases the credit memo. Then check the condition record for the contract price so the next order prices right.",
    "w": [
      "The goods are right; only the price is wrong, and a redelivery adds cost and delay.",
      "",
      "The invoice already posted revenue and a receivable, so the correction is a separate credit document.",
      "A return order is for goods coming back, which this customer does not need to do."
    ],
    "s": "https://learning.sap.com/courses/configuring-billing-in-sap-s-4hana-sales/using-billing-documents-in-complaints-processing_a7aa3c37-ca5e-43c3-9b58-1dd19e056992",
    "from": [
      "solutions-prep:pb-13"
    ]
  },
  {
    "id": "pb-14",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A Schneider Electric order specialist saves an SAP sales order, and SAP reports that the document is incomplete. Where do you see exactly which mandatory fields are missing?",
    "o": [
      "The credit management app",
      "The billing due list",
      "The incompletion log of the sales order",
      "The pricing conditions screen"
    ],
    "a": [
      2
    ],
    "e": "The incompletion log lists the mandatory fields still missing from a sales document, and you can jump from each line to the field and fill it. The List Incomplete Sales Documents app finds all incomplete orders at once. Fix the fields before you chase other teams.",
    "w": [
      "Credit management shows credit blocks, not missing fields.",
      "The billing due list shows deliveries ready to bill, a later step.",
      "",
      "The conditions screen shows prices, not the list of missing fields."
    ],
    "s": "https://learning.sap.com/courses/implementing-sap-s-4hana-cloud-public-edition-sales-configuration/managing-incomplete-documents_fe7d4dff-4d0a-4dad-b9d0-60ab71e51484",
    "from": [
      "solutions-prep:pb-14"
    ]
  },
  {
    "id": "pb-15",
    "t": "products",
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "q": "A buyer at a Schneider Electric strategic account emails that a shipment on an existing order arrived 20 units short. In Salesforce, which record should you log this on?",
    "o": [
      "A case on the customer's account, because it is a support issue to resolve",
      "An opportunity on the account, because the missing units still have to be sold and shipped",
      "A quote, because the quantity changed",
      "A new lead, because the buyer wrote in"
    ],
    "a": [
      0
    ],
    "e": "In Salesforce a case is incoming customer feedback or a support issue that needs to be addressed, and it keeps the account, contact, and history together. An opportunity is a potential sale that moves through stages to Closed Won or Closed Lost. A short shipment is a problem on an order already sold, so it is a case; a new purchase would be an opportunity.",
    "w": [
      "",
      "An opportunity tracks a potential sale, not a problem with goods already ordered.",
      "A quote presents prices for a possible sale; it does not track a complaint.",
      "A lead is a prospect not yet qualified, and this buyer is an existing customer."
    ],
    "s": "https://trailhead.salesforce.com/content/learn/modules/service-cloud-essentials-basics/discover-key-terms-and-customer-channels-for-service",
    "from": [
      "solutions-prep:pb-15"
    ]
  }
]);
