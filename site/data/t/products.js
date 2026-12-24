// Term cards, primary topic Other employers' products. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "outreach-prospect",
    "term": "Prospect",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "prospect",
      "prospects"
    ],
    "short": "In Outreach, a person a rep sells to, stored as one record per unique email address.",
    "more": "Prospects are the people that sequences, tasks, and calls act on. Outreach allows one prospect per unique email address, while accounts and opportunities are matched by their Outreach ID. A Salesforce lead or contact synced without an email can create a duplicate prospect because Outreach has nothing to match on.",
    "ex": "A CSV import has two rows for `dana@acme.example`. Only one prospect is created, and the other row follows the duplicate handling the user picked.",
    "vs": "An account is the company. A prospect is a person at that company.",
    "test": "Say that email is the duplicate key for prospects, so missing emails in the CRM cause duplicates during sync.",
    "see": [
      "outreach-sequence",
      "inbound-outbound-sync",
      "field-mapping"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:outreach-prospect"
    ]
  },
  {
    "id": "outreach-sequence",
    "term": "Sequence",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "sequence",
      "sequences"
    ],
    "short": "In Outreach, an ordered series of steps, such as emails, calls, and tasks, that a prospect moves through on a schedule.",
    "more": "Step types are auto email, manual email, phone call, generic task, and LinkedIn task. An auto email sends on its own at the step interval; a manual email creates a task the rep completes by sending it. A sequence can be shared with the whole org or kept private to its owner.",
    "ex": "A 6 step outbound sequence: day 1 auto email, day 3 phone call, day 5 LinkedIn task, day 8 manual email, day 12 call, day 15 auto email.",
    "vs": "A trigger reacts to an event, such as a field change. A sequence is a planned cadence a prospect is enrolled in.",
    "test": "Know the difference between automatic and manual steps: automatic sends without the rep, manual lands in the rep's task list.",
    "see": [
      "sequence-state",
      "ruleset",
      "outreach-trigger"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:outreach-sequence"
    ]
  },
  {
    "id": "sequence-state",
    "term": "Sequence state",
    "full": "",
    "topic": "products",
    "match": [
      "sequence state",
      "sequence states",
      "finished (replied)",
      "finished (no reply)",
      "paused ooto",
      "opted-out"
    ],
    "short": "The status of one prospect inside one Outreach sequence, such as Active, Paused, Bounced, or Finished (Replied).",
    "more": "States include Pending, Active, Paused, Paused OOTO, Disabled, Failed, Bounced, Finished (Replied), Finished (No Reply), and Opted-Out. A reply or an answered sequenced call moves the prospect to Finished (Replied). An out of office reply sets Paused OOTO, which resumes on its own by default.",
    "ex": "A prospect answers the day 3 call. Their state changes from `Active` to `Finished (Replied)` and the day 5 email never sends.",
    "test": "When a rep asks why a prospect stopped, read the state first: Finished, Bounced, Failed, and Opted-Out each have a different fix.",
    "see": [
      "outreach-sequence",
      "ruleset",
      "outreach-prospect"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:sequence-state"
    ]
  },
  {
    "id": "ruleset",
    "term": "Ruleset",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "ruleset",
      "rulesets"
    ],
    "short": "A reusable set of Outreach sequence behaviors, such as stage changes on reply and out of office handling, applied to many sequences.",
    "more": "A ruleset covers safety settings (how often a prospect can be added, exclusivity, unsubscribe links), opt-out handling, automatic prospect stage updates, out of office pause and auto-resume, and what happens when a meeting is booked. A ruleset in use cannot be deleted; reassign its sequences first.",
    "ex": "Ruleset \"Outbound default\": on reply set stage to `Replied`, on bounce set stage to `Bad Data`, auto-resume OOTO prospects after their return date.",
    "vs": "Sequence settings such as the schedule belong to one sequence. A ruleset is shared across sequences.",
    "test": "Say that rulesets keep behavior consistent across teams and are set up early in onboarding, before reps build sequences.",
    "see": [
      "outreach-sequence",
      "sequence-state",
      "governance-profile"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:ruleset"
    ]
  },
  {
    "id": "outreach-snippet",
    "term": "Snippet",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "snippet",
      "snippets"
    ],
    "short": "A small reusable piece of text or an image that an Outreach user drops into an email, a template, or a sequence step.",
    "more": "A snippet is inserted at the cursor and can carry variables filled from the prospect record. A template is a full pre-written email. Snippets are limited to about 65KB.",
    "ex": "A snippet named \"SOC 2 answer\" holds two sentences about the security report and is inserted into replies to security questions.",
    "vs": "A template is a whole email. A snippet is a block you insert into any email or template.",
    "test": "Recommend templates for whole messages and snippets for approved paragraphs reps reuse.",
    "see": [
      "outreach-sequence",
      "outreach-trigger"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:outreach-snippet"
    ]
  },
  {
    "id": "outreach-trigger",
    "term": "Trigger",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "trigger",
      "triggers"
    ],
    "short": "An Outreach automation that runs actions, such as adding a prospect to a sequence or creating a task, when an event matches its conditions.",
    "more": "A trigger has an event (created, updated, a field change, or a scheduled date), conditions, and actions. Sources include prospects, accounts, opportunities, meetings, calls, and mailings. Time-based triggers need an offset of at least 20 minutes.",
    "ex": "When a prospect is created with `Lead Source = Webinar`, add them to the \"Webinar follow-up\" sequence and assign a call task to the owner.",
    "vs": "A ruleset reacts to events inside a sequence. A trigger reacts to record events anywhere in Outreach.",
    "test": "Use triggers to route inbound leads into sequences automatically, and test conditions on a few records before turning them on for everyone.",
    "see": [
      "outreach-sequence",
      "ruleset",
      "outreach-prospect"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:outreach-trigger"
    ]
  },
  {
    "id": "mailbox-sync",
    "term": "Mailbox sync",
    "full": "",
    "topic": "products",
    "match": [
      "mailbox sync",
      "mailbox",
      "mailboxes"
    ],
    "local": true,
    "short": "The Outreach connection to a user's Gmail or Microsoft mailbox that sends sequence email and pulls in emails with known prospects.",
    "more": "Each mailbox has send and sync settings. Gmail sync reaches back up to one year or the last 10,000 emails, whichever is less. A mailbox that has not synced recently can fail sends with a \"Mailbox not recently synced\" error; the fix is to turn sync on or reconnect the mailbox, then retry from the Outbox.",
    "ex": "Sequence emails show \"Mailbox not recently synced\". The rep opens the mailbox in Personal Settings, finds sync turned off, turns it on, and retries the failed mailings from the Outbox.",
    "test": "When emails fail, check the mailbox connection before the sequence: most send failures are mailbox problems.",
    "see": [
      "sending-limit",
      "outreach-sequence"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:mailbox-sync"
    ]
  },
  {
    "id": "sending-limit",
    "term": "Sending limit",
    "full": "",
    "topic": "products",
    "match": [
      "sending limit",
      "sending limits",
      "email limit",
      "email limits"
    ],
    "short": "A cap on how many emails an Outreach mailbox may send, set per user, per org, and by Outreach itself.",
    "more": "Admins set an org daily limit; a user may set a lower one but not a higher one. Outreach also enforces an absolute cap of 5,000 emails per week per mailbox, counting the web app, the Chrome extension, and the Outlook add-in.",
    "ex": "User limit 75 per day, org limit 50 per day: the rep is throttled to 50.",
    "test": "Explain that the lower of the user and org limits wins, and that the 5,000 per week cap applies on top of both.",
    "see": [
      "mailbox-sync",
      "outreach-sequence"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:sending-limit"
    ]
  },
  {
    "id": "integration-user",
    "term": "Integration user",
    "full": "",
    "topic": "products",
    "match": [
      "integration user"
    ],
    "short": "The Salesforce user whose permissions Outreach uses to read and write CRM records.",
    "more": "As of December 2026, the user who authorizes the connection needs a full Salesforce user license, because the Salesforce Integration license lacks the needed objects. The profile needs API Enabled and field-level security to view and edit every mapped field. Salesforce Essentials editions do not have the REST API access Outreach needs.",
    "ex": "Outbound updates fail with field errors until the admin gives the profile edit access to the custom field `Persona__c`.",
    "vs": "An Outreach admin configures sync in Outreach. The integration user is the Salesforce identity the sync runs as.",
    "test": "In onboarding, check the integration user first: license, API Enabled, and field-level security cause most early sync errors.",
    "see": [
      "field-mapping",
      "inbound-outbound-sync"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:integration-user"
    ]
  },
  {
    "id": "field-mapping",
    "term": "Field mapping",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "field mapping",
      "field mappings"
    ],
    "short": "A link between an Outreach field and a CRM field that says which values sync and in which direction.",
    "more": "Updates In brings CRM changes into Outreach and Updates Out sends Outreach changes to the CRM. New records are created with all mapped fields either way. A picklist value that does not match the allowed list is a common cause of sync errors.",
    "ex": "Map Outreach `Stage` to Salesforce `Lead Status`; the values must match exactly, including spaces and capital letters.",
    "test": "Ask which system owns each field before mapping it, and avoid two-way sync on fields both teams edit.",
    "see": [
      "integration-user",
      "inbound-outbound-sync"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:field-mapping"
    ]
  },
  {
    "id": "inbound-outbound-sync",
    "term": "Inbound and outbound sync",
    "full": "",
    "topic": "products",
    "match": [
      "inbound sync",
      "outbound sync",
      "polling"
    ],
    "short": "The two directions of Outreach CRM sync: inbound pulls CRM records into Outreach, outbound pushes Outreach changes to the CRM.",
    "more": "Outreach polls the CRM for new records and updates every 10 minutes by default and holds outbound updates for 60 seconds to batch them. Each object has its own create and update toggles for each direction. In the sync errors file, an external ID means an inbound error and an internal ID means an outbound error.",
    "ex": "Leads: inbound create and update on, outbound update on. Events: outbound create and update only.",
    "test": "Read the error direction before fixing: inbound errors are usually CRM data or picklists, outbound errors are usually permissions or validation rules.",
    "see": [
      "field-mapping",
      "integration-user"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:inbound-outbound-sync"
    ]
  },
  {
    "id": "governance-profile",
    "term": "Governance profile",
    "full": "",
    "topic": "products",
    "match": [
      "governance profile",
      "governance profiles",
      "profile",
      "profiles"
    ],
    "local": true,
    "short": "An Outreach set of permissions that controls what a group of users can see and do.",
    "more": "Outreach ships with Admin and Default profiles, which cannot be deleted, and admins can add custom ones. Record visibility can be all records, owned records, owned and reports' records, or owned and peers' records. Roles define the reporting hierarchy that the reports' options rely on.",
    "ex": "Manager profile: may send from their own mailbox and their direct reports' mailboxes; can delete prospects assigned to them and their reports.",
    "vs": "A profile says what actions are allowed. A role says who reports to whom.",
    "test": "Design profiles before inviting users, and keep the number small so admins can maintain them.",
    "see": [
      "ruleset",
      "integration-user"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:governance-profile"
    ]
  },
  {
    "id": "kaia",
    "term": "Kaia",
    "full": "",
    "topic": "products",
    "match": [
      "kaia"
    ],
    "short": "Outreach's conversation intelligence feature that joins meetings, records them, and gives a live transcript, notes, and action items.",
    "more": "The Kaia assistant joins Zoom or Microsoft Teams meetings as a participant about a minute before start. It captures spoken audio only, not meeting chat, and for phone calls works only with Outreach Voice.",
    "ex": "After a discovery call, the rep opens the Kaia recording, searches the transcript for \"pricing\", and sends the action items in the follow-up email.",
    "test": "Be ready to explain recording consent settings and that a waiting room means someone must admit the Kaia assistant.",
    "see": [
      "outreach-prospect",
      "outreach-sequence"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:kaia"
    ]
  },
  {
    "id": "affirm-checkout-token",
    "term": "Checkout token",
    "full": "",
    "topic": "products",
    "match": [
      "checkout token",
      "checkout_token"
    ],
    "short": "The value Affirm sends to the merchant after the shopper confirms a loan, which the merchant server uses to authorize the transaction.",
    "more": "Affirm posts the token to the `user_confirmation_url` in the checkout object, by POST by default or by GET if configured. The merchant server passes it as `transaction_id` to `POST /api/v1/transactions` right away, then stores the returned transaction `id` for later actions.",
    "ex": "`POST https://api.affirm.com/api/v1/transactions` with body `{\"transaction_id\":\"<checkout_token>\",\"order_id\":\"ORD-1042\"}`.",
    "vs": "The checkout token identifies the finished checkout. The transaction `id` returned on authorize is what capture, void, and refund use.",
    "test": "Say the token goes to the backend and is authorized immediately; until then the transaction is not active.",
    "see": [
      "affirm-authorization",
      "affirm-js",
      "affirm-api-keys"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:affirm-checkout-token"
    ]
  },
  {
    "id": "affirm-js",
    "term": "Affirm.js",
    "full": "",
    "topic": "products",
    "match": [
      "affirm.js"
    ],
    "short": "Affirm's JavaScript library that a merchant loads in the page head to show promotional messaging and open checkout.",
    "more": "It is configured with the merchant's public API key and a script URL for sandbox or production. It creates the global `affirm` object with `affirm.checkout()`, `affirm.checkout.open()`, and `affirm.ui` helpers.",
    "ex": "Sandbox script: `https://cdn1-sandbox.affirm.com/js/v2/affirm.js`; production loads from `cdn1.affirm.com`.",
    "test": "When messaging or checkout fails after go-live, check the key and script environment first.",
    "see": [
      "promotional-messaging",
      "affirm-api-keys",
      "affirm-checkout-token"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:affirm-js"
    ]
  },
  {
    "id": "affirm-authorization",
    "term": "Authorization",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "authorization",
      "authorize",
      "authorized",
      "authorization window"
    ],
    "short": "In Affirm, the approved loan amount held for a merchant order before any money moves to the merchant.",
    "more": "The merchant authorizes each loan once for the full order amount. The authorization expires after 30 days by default, and an expired authorization shows as voided. The window can be set with Affirm to fit shipping times.",
    "ex": "Response: `{\"id\":\"AMLC-5X0W\",\"status\":\"authorized\",\"amount\":49999}`. The merchant checks that 49999 cents equals the order total.",
    "vs": "Authorization reserves the loan. Capture turns it into a payment to the merchant.",
    "test": "Ask how long the merchant takes to ship; if longer than 30 days, plan the window or split capture.",
    "see": [
      "affirm-capture",
      "affirm-void",
      "split-capture"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:affirm-authorization"
    ]
  },
  {
    "id": "affirm-capture",
    "term": "Capture",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "capture",
      "captured",
      "captures"
    ],
    "short": "The Affirm call that completes an authorized loan so the merchant gets paid, usually made when the order ships.",
    "more": "Capture uses the transaction `id` and can send an `amount` in cents for a partial capture. Affirm's business page says that it pays the merchant within 1 to 3 business days. The shopper's first payment is due 30 days after capture for monthly plans or 2 weeks for Pay in 4.",
    "ex": "`POST /api/v1/transactions/AMLC-5X0W/capture` with `{\"amount\":49999,\"shipping_carrier\":\"USPS\"}`.",
    "vs": "Void cancels before capture. Refund returns money after capture.",
    "test": "If a merchant says they were never paid, first check whether the order was captured.",
    "see": [
      "affirm-authorization",
      "split-capture",
      "affirm-settlement"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:affirm-capture"
    ]
  },
  {
    "id": "affirm-void",
    "term": "Void",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "void",
      "voided",
      "voids"
    ],
    "short": "The Affirm call that permanently cancels an authorized loan that has not been captured.",
    "more": "Affirm can only void uncaptured loans, and it notifies the customer. With split capture, void releases the part that will not be captured. A voided transaction allows no further actions except read.",
    "ex": "The shopper cancels before shipping: `POST /api/v1/transactions/AMLC-5X0W/void`.",
    "vs": "Refund applies after capture. Void applies before capture.",
    "test": "Match the action to the state: authorized means void, captured means refund.",
    "see": [
      "affirm-authorization",
      "affirm-capture",
      "split-capture"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:affirm-void"
    ]
  },
  {
    "id": "split-capture",
    "term": "Split capture",
    "full": "",
    "topic": "products",
    "match": [
      "split capture",
      "partial capture",
      "partial captures"
    ],
    "short": "Capturing one Affirm authorization in several smaller amounts as parts of the order ship.",
    "more": "Each capture sends an `amount`, and the sum cannot exceed the authorized total. All captures must happen inside the authorization window; uncaptured money is released with void.",
    "ex": "Authorized $500. Capture $300 on box 1, capture $150 on box 2, void the last $50 when an item is discontinued.",
    "test": "Say the three rules: sum of captures at most the authorization, inside the window, void the rest.",
    "see": [
      "affirm-capture",
      "affirm-void",
      "affirm-authorization"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:split-capture"
    ]
  },
  {
    "id": "affirm-api-keys",
    "term": "Public and private API keys",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "public api key",
      "private api key",
      "public key",
      "private key",
      "sandbox"
    ],
    "short": "The two Affirm keys for each environment: a public key used in the browser and a private key kept on the merchant server.",
    "more": "Each admin account gets four keys: a public and a private key for sandbox and the same for production. Objects in one environment cannot be used from the other. Sandbox does not process real payments.",
    "ex": "Staging uses the sandbox public key in Affirm.js and `sandbox.affirm.com`; production uses the live public key and `api.affirm.com`.",
    "vs": "The public key can be seen by anyone and only creates tokens. The private key can make API calls and must never reach the browser.",
    "test": "When something works in staging but not live, check for sandbox keys or URLs in production.",
    "see": [
      "affirm-js",
      "affirm-checkout-token"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:affirm-api-keys"
    ]
  },
  {
    "id": "promotional-messaging",
    "term": "Promotional messaging",
    "full": "",
    "topic": "products",
    "match": [
      "promotional messaging",
      "as low as"
    ],
    "short": "Affirm.js elements that show an estimated monthly payment on product, cart, and other pages.",
    "more": "The element uses class `affirm-as-low-as`, a `data-amount` in cents, and a `data-page-type` such as `product` or `cart`. When the price changes on the page, call `affirm.ui.refresh()` inside `affirm.ui.ready()` or the message shows a stale amount.",
    "ex": "`<p class=\"affirm-as-low-as\" data-page-type=\"product\" data-amount=\"129900\"></p>` for a $1,299.00 item.",
    "test": "Remember amounts are in cents: `data-amount=\"1299\"` means $12.99, not $1,299.",
    "see": [
      "affirm-js",
      "affirm-api-keys"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:promotional-messaging"
    ]
  },
  {
    "id": "affirm-settlement",
    "term": "Settlement",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "settlement",
      "settlements",
      "settlement report",
      "settlement reports"
    ],
    "short": "Affirm's payout of captured funds to the merchant's bank account, with refunded amounts withheld.",
    "more": "After capture Affirm pays the merchant within 1 to 3 business days, says its business page. Refunded amounts are withheld from the next settlement. Settlement reports use the `order_id` to match Affirm transactions to the merchant's orders.",
    "ex": "A merchant captures $1,000 and refunds $200 the same week; the refund is withheld from the next deposit.",
    "test": "For reconciliation questions, ask whether `order_id` was sent on authorize or capture; without it matching is manual.",
    "see": [
      "affirm-capture",
      "affirm-dispute"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:affirm-settlement"
    ]
  },
  {
    "id": "affirm-virtual-card",
    "term": "Virtual card",
    "full": "",
    "topic": "products",
    "match": [
      "virtual card",
      "vcn"
    ],
    "short": "An Affirm option where Affirm gives the merchant a one-time card number to charge through the merchant's existing card processor.",
    "more": "The checkout object sets `merchant.use_vcn` to `true` and opens with `affirm.checkout.open_vcn()`, which supports modal mode only. Authorization, capture, and refund then run through the merchant's own card processor, not the Affirm transactions API.",
    "ex": "A marketplace that is not the merchant of record cannot call the Affirm API for each seller, so it takes the virtual card and charges it like any card.",
    "vs": "With the direct API, Affirm settles with the merchant directly and the merchant calls capture and refund on Affirm.",
    "test": "For a virtual card merchant, troubleshoot captures and refunds in their payment processor first.",
    "see": [
      "affirm-js",
      "affirm-capture"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:affirm-virtual-card"
    ]
  },
  {
    "id": "affirm-dispute",
    "term": "Dispute",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "dispute",
      "disputes",
      "disputed"
    ],
    "short": "A customer challenge of an Affirm purchase, during which funds are withheld from the merchant until it is resolved.",
    "more": "The Disputes API V3 is Affirm's current integration and replaces V1. The field `response_due_by` holds the deadline for merchant evidence and stays null until merchant action is needed. Outcomes include closed in the merchant's favor, the customer's favor, or partly in the customer's favor.",
    "ex": "Webhook `purchase_dispute_updated` arrives with `dispute_status` `action_required_merchant`; the merchant uploads tracking proof before `response_due_by`.",
    "test": "Tell merchants to watch `response_due_by` and submit evidence before it; V3 accepts several files per submission.",
    "see": [
      "affirm-settlement",
      "affirm-capture"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:affirm-dispute"
    ]
  },
  {
    "id": "ramp",
    "term": "Ramp",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "Ramp"
    ],
    "short": "A finance platform for corporate cards, expense management, bill pay, and banking that syncs its records to the customer's accounting system.",
    "more": "Ramp codes each card charge, reimbursement, and bill with accounting fields such as GL account, department, class, and location. A direct integration then pushes those records to the ERP, for example NetSuite. Ramp pulls vendors, accounts, and classification values from the ERP so users can only pick valid values.",
    "ex": "A controller says: \"Every card swipe should land in NetSuite already coded to the right department, without anyone keying it.\"",
    "vs": "An ERP such as NetSuite is the system of record for the general ledger. Ramp is where the spend happens and gets coded before it reaches the ledger.",
    "test": "Describe Ramp in one line, then say what it sends to the ERP (card transactions, bills, reimbursements, payments) and what it reads back (accounts, vendors, classifications).",
    "see": [
      "credit-card-charge",
      "vendor-bill",
      "netsuite-classification"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:ramp"
    ]
  },
  {
    "id": "netsuite-subsidiary",
    "term": "Subsidiary",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "subsidiary",
      "subsidiaries",
      "OneWorld",
      "NetSuite OneWorld"
    ],
    "short": "In NetSuite OneWorld, a separate legal entity in one account; subsidiaries form a tree under a root subsidiary.",
    "more": "Each OneWorld transaction generally posts to one subsidiary, except intercompany transactions. Departments, classes, locations, and custom segments must be associated with a subsidiary before they can be used on its records. A OneWorld account has a limit of 250 subsidiaries, including the root.",
    "ex": "A customer has `Acme Inc. (US)` as the root and `Acme Ltd (UK)` under it. Ramp maps its UK entity to the UK subsidiary, and UK spend posts in GBP.",
    "vs": "A department or class is a reporting tag inside one company. A subsidiary is a legal entity with its own books, currency, and tax rules.",
    "test": "Ask early whether the customer sees Subsidiary Settings Manager in NetSuite. Ramp uses that to pick the OneWorld setup path, and every Ramp entity must map to a subsidiary.",
    "see": [
      "netsuite-classification",
      "ramp",
      "netsuite-accounting-period"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:netsuite-subsidiary"
    ]
  },
  {
    "id": "netsuite-classification",
    "term": "Department, class, and location",
    "full": "",
    "topic": "products",
    "match": [
      "classifications",
      "custom segment",
      "custom segments"
    ],
    "local": true,
    "short": "NetSuite classification fields that tag records and transactions so you can report by team, category, or place.",
    "more": "An administrator enables each classification and creates its values. Custom segments add more classification fields of the same kind, and you can create as many as you need. In OneWorld every value must be associated with a subsidiary.",
    "ex": "A Ramp card charge line is coded `Department: Marketing`, `Class: Paid Social`, `Location: New York`, and the income statement can then be run by location.",
    "vs": "A GL account says what kind of money it is (travel expense). A classification says who or where it belongs to (Sales team, London).",
    "test": "In a Ramp implementation, map which classifications are required in NetSuite before the first sync. For a custom segment, Ramp needs it visible on the Credit Card, Bill, Bill Payment, or Purchase Order form.",
    "see": [
      "netsuite-subsidiary",
      "ramp",
      "credit-card-charge"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:netsuite-classification"
    ]
  },
  {
    "id": "vendor-bill",
    "term": "Vendor bill",
    "full": "",
    "topic": "products",
    "match": [
      "vendor bill",
      "vendor bills",
      "bill",
      "bills"
    ],
    "local": true,
    "short": "A NetSuite transaction that records an amount owed to a vendor, to be paid later.",
    "more": "You enter bills when they arrive and pay them when due, which keeps track of paid and unpaid payables. Ramp syncs Bill Pay bills and employee reimbursements as vendor bills. For reimbursements the vendor is the employee, named like `Jane Doe Ramp` by default.",
    "ex": "A $1,250 invoice from a printing vendor is approved in Ramp Bill Pay and syncs as an open vendor bill with due date 30 June.",
    "vs": "A check pays an expense on the spot, which suits cash basis bookkeeping. A bill records the debt first and a bill payment settles it later.",
    "test": "Say that Ramp reimbursements land as vendor bills, not NetSuite expense reports. Customers who expect expense reports often look in the wrong place.",
    "see": [
      "bill-payment",
      "ramp",
      "credit-card-charge"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:vendor-bill"
    ]
  },
  {
    "id": "bill-payment",
    "term": "Bill payment",
    "full": "",
    "topic": "products",
    "match": [
      "bill payment",
      "bill payments",
      "Pay Bills"
    ],
    "short": "A NetSuite transaction that pays one or more open vendor bills and lowers accounts payable.",
    "more": "If a company uses Accounts Payable, NetSuite says to use Pay Bills rather than Write Checks. When Ramp pays a bill or reimbursement by ACH or another synced method, it creates a bill payment and the bill shows as paid. A batch of reimbursements becomes one bill payment that applies to all of its bills.",
    "ex": "Ramp pays 12 reimbursements in one ACH batch. NetSuite gets 12 vendor bills and one bill payment applied to all 12.",
    "vs": "A vendor bill records what is owed. A bill payment records that it was paid.",
    "test": "If bills sync but payments fail with a Pay Bills permission message, the integration role needs Edit on the Transactions, Pay Bills permission.",
    "see": [
      "vendor-bill",
      "netsuite-role",
      "ramp"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:bill-payment"
    ]
  },
  {
    "id": "credit-card-charge",
    "term": "Credit card charge",
    "full": "",
    "topic": "products",
    "match": [
      "credit card charge",
      "credit card charges",
      "credit card transaction",
      "credit card transactions"
    ],
    "short": "A NetSuite transaction that records one purchase on a company credit card, against the credit card account.",
    "more": "It names the vendor, the credit card account, the amount and date, and expense lines with accounts and classifications. Ramp syncs every card transaction as a credit card transaction, carrying subsidiary, vendor, account, department, class, location, memo, and a receipt link. A refund on the card uses a separate credit card refund transaction.",
    "ex": "A $480 airline charge syncs with account `2105 Ramp Card` and an expense line to `6120 Travel`, department `Sales`.",
    "vs": "A vendor bill is a debt to pay later. A card charge is already paid by the card, so it adds to the card liability instead.",
    "test": "Say which account is the liability side (the Ramp card account) and which is the expense side (the GL account coded in Ramp).",
    "see": [
      "ramp",
      "vendor-bill",
      "netsuite-classification"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:credit-card-charge"
    ]
  },
  {
    "id": "journal-entry",
    "term": "Journal entry",
    "full": "",
    "topic": "products",
    "match": [
      "journal entry",
      "journal entries"
    ],
    "short": "A NetSuite transaction that adjusts account balances with debit and credit lines that must total the same amount.",
    "more": "Use it for adjustments that no standard transaction covers, such as opening balances, depreciation, or moving amounts between accounts. Journal entries are not posted until approved, and you cannot pick a closed period for one pending approval. Ramp uses journal entries for accruals, repayments, and some transfers.",
    "ex": "Month end: debit `6120 Travel` 3,400 and credit `2400 Accrued Liabilities` 3,400 for card spend not yet synced.",
    "vs": "A vendor bill or card charge is a business event with a vendor. A journal entry moves amounts between accounts directly.",
    "test": "Remember the balance rule: total debits equal total credits, or NetSuite will not save it.",
    "see": [
      "netsuite-accounting-period",
      "credit-card-charge",
      "vendor-bill"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:journal-entry"
    ]
  },
  {
    "id": "netsuite-accounting-period",
    "term": "Accounting period",
    "full": "",
    "topic": "products",
    "match": [
      "accounting period",
      "accounting periods",
      "posting period",
      "closed period",
      "locked period"
    ],
    "short": "A span of time, usually a month, that NetSuite transactions post into and that finance locks and then closes at month end.",
    "more": "Locking (Lock A/R, Lock A/P, Lock Payroll, Lock All) limits posting, but users with Override Period Restrictions can still post. Closing is the last step: no one can make general ledger changes until the period is reopened, and reopening also reopens later closed periods. Ramp moves an unsynced bill dated in a closed period to the first day of the next open period, but it does not move bills that already synced.",
    "ex": "March is closed. An edit to a bill synced in March fails with \"The G/L impact of a transaction in a closed period cannot be changed.\"",
    "vs": "Locked stops most users and can be overridden. Closed stops everyone until reopened.",
    "test": "For a closed period error on an already synced record, give two options: reopen, retry, and close again, or correct it in NetSuite and mark it as synced in Ramp.",
    "see": [
      "journal-entry",
      "vendor-bill",
      "netsuite-role"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:netsuite-accounting-period"
    ]
  },
  {
    "id": "token-based-authentication",
    "term": "Token-based authentication",
    "full": "",
    "topic": "products",
    "match": [
      "token-based authentication",
      "TBA"
    ],
    "short": "A NetSuite way for an integration to call the APIs with tokens instead of a stored user password.",
    "more": "The integration record gives a consumer key and secret. An access token for one user, role, and integration gives a token ID and secret; both pairs show only once. Ramp's current NetSuite connection uses TBA with SOAP web services, REST web services, and token-based authentication turned on.",
    "ex": "Setup: in Enable Features, SuiteCloud tab, check `TOKEN BASED AUTHENTICATION`, then approve access for the `Ramp Accountant` role.",
    "vs": "OAuth 2.0 is the other NetSuite method. Oracle now says to use OAuth 2.0 for new integrations and that, as of 2027.1, no new TBA integrations can be created for SOAP, REST, and RESTlets.",
    "test": "Say the token is tied to a role, so the integration can do only what that role allows. Tokens are not copied to a refreshed sandbox, so a sandbox needs new ones.",
    "see": [
      "netsuite-role",
      "ramp",
      "saved-search"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:token-based-authentication"
    ]
  },
  {
    "id": "netsuite-role",
    "term": "Role",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "role",
      "roles",
      "Ramp Accountant"
    ],
    "short": "A NetSuite set of permissions given to a user; an integration acts with the permissions of its role.",
    "more": "Each permission has a level: View, Create, Edit, or Full, and each adds to the one before. Ramp connects through a role called Ramp Accountant that the admin adds to their user. Missing or too low permissions show up as permission violation sync errors.",
    "ex": "Error: \"You need a higher level of the Pay Bills permission.\" Fix: set Pay Bills to Edit on the role.",
    "vs": "A user is a person. A role is what that person or integration may do.",
    "test": "When a sync error names a permission, change the role, not the data, then retry.",
    "see": [
      "token-based-authentication",
      "bill-payment",
      "netsuite-accounting-period"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:netsuite-role"
    ]
  },
  {
    "id": "saved-search",
    "term": "Saved search",
    "full": "",
    "topic": "products",
    "match": [
      "saved search",
      "saved searches",
      "SuiteQL"
    ],
    "short": "A reusable NetSuite search definition with filters and display settings that you can run again and share.",
    "more": "Users with the Publish Search permission can share results and email them on a schedule. SuiteQL is NetSuite's SQL-92 based query language, available through SuiteAnalytics Connect, the SuiteScript N/query module, and REST web services. SuiteQL applies the same role-based access as SuiteAnalytics Workbook.",
    "ex": "A saved search of vendor bills with memo containing `Ramp` and status Open, emailed to AP every Monday.",
    "vs": "A saved search is built in the UI and shared with users. SuiteQL is a query you write in SQL, mostly for integrations and analysts.",
    "test": "Offer a saved search to reconcile what Ramp synced against NetSuite after go-live.",
    "see": [
      "token-based-authentication",
      "vendor-bill",
      "netsuite-role"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:saved-search"
    ]
  },
  {
    "id": "rescale",
    "term": "Rescale",
    "full": "",
    "topic": "products",
    "match": [
      "Rescale"
    ],
    "short": "A cloud platform for running engineering simulation software on high performance computing clusters.",
    "more": "A user picks the software and version, a command, input files, and hardware; Rescale provisions a cluster, runs the job, and stores the outputs. It also offers cloud workstations, licensing services, storage, an API and CLI, and budgets for administrators. The catalog includes CFD solvers such as Ansys Fluent and STAR-CCM+, FEA such as Ansys Mechanical, and EDA tools such as Keysight ADS.",
    "ex": "An engineer uploads `wing.zip`, picks STAR-CCM+, a High-Speed Interconnect coretype with 256 cores, and a 12 hour walltime.",
    "vs": "An on-premises HPC cluster has fixed hardware and a queue. Rescale provisions cloud hardware for each job.",
    "test": "Explain a job as five parts: inputs, software and version, command, hardware, outputs.",
    "see": [
      "coretype",
      "walltime",
      "job-priority"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:rescale"
    ]
  },
  {
    "id": "coretype",
    "term": "Coretype",
    "full": "",
    "topic": "products",
    "match": [
      "coretype",
      "coretypes",
      "core type",
      "core types"
    ],
    "short": "A Rescale hardware configuration, usually one cloud instance type, chosen with a core count for a job or workstation.",
    "more": "Coretypes differ in memory per core, local storage, network speed, processor, and GPU. Categories include General Purpose, High-Speed Interconnect, Large Memory, GPU, and GPU Rendering. CPU coretypes expose no GPU even if the solver could use one.",
    "ex": "An FEA job that dies with exit code 137 moves from a General Purpose coretype to a Large Memory coretype.",
    "vs": "A Coretype Collection, named with \"Plus\", lets Rescale run the job on any matching coretype at or above a baseline.",
    "test": "Ask three questions: compute or memory bound, tightly coupled MPI or not, GPU solver or not.",
    "see": [
      "mpi",
      "rescale",
      "walltime"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:coretype"
    ]
  },
  {
    "id": "walltime",
    "term": "Walltime",
    "full": "",
    "topic": "products",
    "match": [
      "walltime",
      "wall time"
    ],
    "short": "The maximum time a Rescale job may run before Rescale stops it.",
    "more": "Rescale calls it a failsafe, not a reservation. You pay only for time used, so a longer walltime adds no cost by itself. A job that hits its walltime is stopped mid-run and loses unsaved progress.",
    "ex": "Expected run 6 hours, walltime set to 10 hours.",
    "vs": "A budget caps money across jobs. Walltime caps time for one job.",
    "test": "Tell customers to set walltime above the expected run time and use budgets for spend control.",
    "see": [
      "checkpoint-restart",
      "rescale-budget",
      "job-priority"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:walltime"
    ]
  },
  {
    "id": "job-priority",
    "term": "Job priority",
    "full": "",
    "topic": "products",
    "match": [
      "On-Demand Priority",
      "On-Demand Economy",
      "On-Demand Reserved",
      "ODP",
      "ODE",
      "ODR"
    ],
    "short": "The Rescale setting that trades price against interruption risk: On-Demand Priority, On-Demand Economy, or On-Demand Reserved.",
    "more": "ODP is the default and holds capacity for the whole run. ODE is cheaper interruptible capacity; when the provider reclaims it, Rescale requeues the job and the application restarts from the start or a checkpoint. ODR uses reliable capacity priced against a commitment the organization made.",
    "ex": "A 40 minute parameter study child job runs fine on ODE. A 30 hour run with no checkpoints stays on ODP.",
    "vs": "Off-peak deferral is separate: it delays the start for a discount but keeps the chosen priority.",
    "test": "The deciding factor is job length and whether the solver checkpoints. ODE is not offered for workstations.",
    "see": [
      "checkpoint-restart",
      "walltime",
      "rescale"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:job-priority"
    ]
  },
  {
    "id": "byol",
    "term": "BYOL",
    "full": "Bring your own license",
    "topic": "products",
    "match": [
      "BYOL",
      "bring your own license",
      "license server",
      "license servers"
    ],
    "short": "A Rescale licensing model where a job uses a software license the customer already owns, served by their license server.",
    "more": "The user checks Use Existing License and enters the server, usually as `port@hostname`. Rescale can connect to it through a Company License Proxy, or host a license server for FlexLM, RLM, and LSTC licenses. Checkout errors usually appear near the top of `process_output.log`.",
    "ex": "License server entered as `27000@lic.example.com`; the log shows \"License Server UP; Vendor Daemon Down\".",
    "vs": "On-demand licensing (ODL) means Rescale provides the license as part of a per-use software charge.",
    "test": "For a checkout failure, ask which model the job used, then read the top of `process_output.log` before touching hardware.",
    "see": [
      "rescale",
      "coretype",
      "job-priority"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:byol"
    ]
  },
  {
    "id": "mpi",
    "term": "MPI",
    "full": "Message Passing Interface",
    "topic": "products",
    "match": [
      "MPI",
      "mpirun"
    ],
    "short": "A standard way for many copies of one program to split a problem and exchange data while they run, often across many machines.",
    "more": "Each copy has a rank, such as 0 of 6. `mpirun -n 6 app` starts six copies, and without `-n` Open MPI starts one per processor core. Tightly coupled MPI jobs need fast networking, which is why Rescale has High-Speed Interconnect coretypes.",
    "ex": "`mpirun -n 64 simpleFoam -parallel` runs a CFD case on 64 cores.",
    "vs": "Threads (SMP) share memory on one machine. MPI processes have their own memory and send messages.",
    "test": "Say that more cores is not always faster: scaling depends on the solver and the mesh, so test small first.",
    "see": [
      "coretype",
      "rescale",
      "walltime"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:mpi"
    ]
  },
  {
    "id": "checkpoint-restart",
    "term": "Checkpoint restart",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "checkpoints",
      "checkpointing"
    ],
    "short": "Resuming a simulation from a saved intermediate state instead of starting over.",
    "more": "The solver writes its state to files at intervals. After a stop, an interruption, or a failure, the next run reads the latest state and continues. On Rescale it decides whether On-Demand Economy is a good fit.",
    "ex": "A solver writes state every 500 iterations; after an interruption at iteration 2,300 it resumes from iteration 2,000.",
    "vs": "Requeue is what the platform does after an interruption. Checkpoint restart is what lets the solver skip work already done.",
    "test": "Before you recommend cheaper interruptible capacity, ask whether checkpointing is on.",
    "see": [
      "job-priority",
      "walltime",
      "rescale"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:checkpoint-restart"
    ]
  },
  {
    "id": "rescale-budget",
    "term": "Budget",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "budget",
      "budgets",
      "deposit"
    ],
    "short": "A Rescale spending cap on a member, workspace, set of workspaces, or project, in money or core hours.",
    "more": "A deposit holds funds and a budget permits spending; a job must pass both checks, and either can block it alone. Member budgets take precedence over workspace, organization, and project budgets. Project budgets never see storage or data transfer.",
    "ex": "A job fails at submit although the workspace budget has room, because the member budget is used up.",
    "vs": "Walltime limits time for one job. A budget limits spend across many jobs.",
    "test": "When a job is blocked on cost, ask whether the deposit or the budget stopped it; the fixes differ.",
    "see": [
      "walltime",
      "rescale",
      "job-priority"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:rescale-budget"
    ]
  },
  {
    "id": "schedule-line",
    "term": "Schedule line",
    "full": "",
    "topic": "products",
    "match": [
      "schedule line",
      "schedule lines"
    ],
    "short": "The part of an SAP sales order item that holds delivery dates and quantities, including the confirmed quantity and date.",
    "more": "A sales order has a header and items, and each item carries schedule lines. A successful availability check produces a confirmed schedule line. If stock is short, SAP shows what it can confirm and when.",
    "ex": "Item 10: requested 200 on 10 June; schedule line confirms 200 on 24 June.",
    "vs": "The requested date is what the customer asked for. The confirmed date is what SAP can commit.",
    "test": "Always quote the confirmed date to the customer, and say whether it covers the full quantity.",
    "see": [
      "atp-check",
      "goods-issue",
      "incompletion-log"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:schedule-line"
    ]
  },
  {
    "id": "atp-check",
    "term": "ATP check",
    "full": "Available-to-promise check",
    "topic": "products",
    "match": [
      "ATP",
      "aATP",
      "availability check",
      "available-to-promise",
      "backorder processing"
    ],
    "short": "The SAP availability check that compares an order item's requested quantity and date with what is available to promise.",
    "more": "If enough is available, SAP confirms the request and reserves that quantity. If not, it shows what can be confirmed or applies a default proposal. Backorder processing later redistributes confirmed quantities between orders when supply changes.",
    "ex": "A rush order finds no stock; backorder processing moves confirmation from a lower priority order to it.",
    "vs": "Stock on hand is one input. ATP also subtracts quantities already confirmed to other orders.",
    "test": "Judge availability from the ATP quantity, not from raw stock views, which can mislead.",
    "see": [
      "schedule-line",
      "goods-issue",
      "delivery-block"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:atp-check"
    ]
  },
  {
    "id": "goods-issue",
    "term": "Goods issue",
    "full": "",
    "topic": "products",
    "match": [
      "goods issue",
      "post goods issue",
      "outbound delivery",
      "outbound deliveries"
    ],
    "short": "The SAP posting that records goods leaving the warehouse for the customer.",
    "more": "It is posted on the outbound delivery after picking. It reduces stock quantity and value, records cost of goods sold, and adds the delivery to the billing due list. Billing then creates the billing document that posts revenue and the customer receivable.",
    "ex": "Delivery 80012345 for 200 units: picking done, goods issue posted at 16:05, invoice created that night.",
    "vs": "Goods issue moves inventory. Billing creates the invoice.",
    "test": "Walk order to cash in order: sales order, outbound delivery, picking, goods issue, billing.",
    "see": [
      "schedule-line",
      "credit-memo-request",
      "delivery-block"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:goods-issue"
    ]
  },
  {
    "id": "incompletion-log",
    "term": "Incompletion log",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "incompletion log",
      "incomplete"
    ],
    "short": "The SAP list of mandatory fields still missing from a sales document.",
    "more": "You open it from the sales order and can jump from each entry to the missing field. The List Incomplete Sales Documents app finds all incomplete orders at once.",
    "ex": "Order 1200456 lists missing `Incoterms` and `Customer reference` on the header.",
    "vs": "A block is set on purpose to stop a step. Incompleteness means data is missing.",
    "test": "When an order will not move forward, check the incompletion log before you call another team.",
    "see": [
      "delivery-block",
      "schedule-line",
      "partner-functions"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:incompletion-log"
    ]
  },
  {
    "id": "delivery-block",
    "term": "Delivery block and billing block",
    "full": "",
    "topic": "products",
    "match": [
      "delivery block",
      "delivery blocks",
      "billing block",
      "billing blocks",
      "credit block",
      "documented credit decision"
    ],
    "short": "SAP fields on a sales order that stop delivery creation or billing until someone removes them.",
    "more": "A delivery block can sit on the header, item, or schedule line; a billing block on the header or item. A failed credit check blocks the order for delivery and records a documented credit decision, which a later credit limit change does not update. The credit team releases it in Manage Documented Credit Decisions.",
    "ex": "Message: \"Order blocked for delivery as a result of credit check.\" Credit status: Not Approved.",
    "vs": "A delivery block stops shipping. A billing block lets shipping happen but stops the invoice.",
    "test": "Name which block it is and who owns it: credit owns credit blocks, billing owns billing blocks.",
    "see": [
      "incompletion-log",
      "credit-memo-request",
      "atp-check"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:delivery-block"
    ]
  },
  {
    "id": "credit-memo-request",
    "term": "Credit memo request",
    "full": "",
    "topic": "products",
    "match": [
      "credit memo request",
      "credit memo requests",
      "credit memo",
      "credit memos",
      "return order",
      "returns order"
    ],
    "short": "An SAP sales document that asks to credit a customer, created usually with reference to an invoice and blocked for billing until approved.",
    "more": "The responsible person reviews it and removes the billing block to release the credit memo. Invoice correction requests handle price or quantity differences on a billed invoice. A return order is for goods sent back: returns delivery, goods receipt, then the billing block is removed and the credit memo created.",
    "ex": "Invoice 90034567 billed list price; a credit memo request for the $1,140 difference is created and released.",
    "vs": "A return order brings goods back. A credit memo request credits money without goods moving.",
    "test": "For a price complaint, credit the difference and then fix the condition record so the next order prices right.",
    "see": [
      "condition-technique",
      "delivery-block",
      "goods-issue"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:credit-memo-request"
    ]
  },
  {
    "id": "partner-functions",
    "term": "Partner functions",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "sold-to party",
      "ship-to party",
      "bill-to party",
      "payer",
      "sold-to",
      "ship-to",
      "bill-to",
      "business partner"
    ],
    "short": "The roles a business partner plays on an SAP sales document: sold-to, ship-to, bill-to, and payer.",
    "more": "The sold-to party places the order, the ship-to receives the goods, the bill-to gets the invoice, and the payer pays it. The simplest setup gives all four to one business partner. They are usually proposed from the customer master when the order is created.",
    "ex": "An OEM's head office is sold-to and payer; its plant in Lyon is the ship-to.",
    "vs": "The business partner is the master record. A partner function is its role on one document.",
    "test": "For a misrouted shipment or invoice, check the ship-to or bill-to on the order before blaming logistics.",
    "see": [
      "incompletion-log",
      "schedule-line",
      "incoterms"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:partner-functions"
    ]
  },
  {
    "id": "condition-technique",
    "term": "Pricing conditions",
    "full": "",
    "topic": "products",
    "match": [
      "condition technique",
      "condition record",
      "condition records",
      "condition type",
      "condition types",
      "pricing procedure"
    ],
    "short": "How SAP prices a sales order: a pricing procedure lists condition types, and condition records hold the actual prices and discounts.",
    "more": "Each condition type has an access sequence that searches condition tables for a valid record, most specific first. Records can have quantity scales. Header conditions are entered by hand and spread across items.",
    "ex": "A condition record says material X for customer Y costs 85.00 EUR from 1 January to 31 December.",
    "vs": "A list price is one condition type. A customer contract price is usually a more specific condition record that wins the search.",
    "test": "For a pricing discrepancy, open the item's conditions and see which record was found, before you change anything.",
    "see": [
      "credit-memo-request",
      "partner-functions",
      "schedule-line"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:condition-technique"
    ]
  },
  {
    "id": "incoterms",
    "term": "Incoterms",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "Incoterms",
      "Incoterm",
      "EXW",
      "FCA",
      "DAP",
      "DPU",
      "DDP",
      "CIF",
      "CIP",
      "CPT",
      "FAS",
      "CFR"
    ],
    "short": "Eleven three-letter trade terms from the ICC that split costs, risks, and delivery duties between seller and buyer.",
    "more": "The current edition is Incoterms 2020. Rules such as EXW, FCA, DAP, and DDP apply to any transport; FAS, FOB, CFR, and CIF are for sea and inland waterway. They do not set when ownership passes, the price, or the payment method.",
    "ex": "`CFR Shanghai, Incoterms 2020`: risk passes to the buyer once the goods are on board at the port of shipment.",
    "vs": "Payment terms say when the customer pays. Incoterms say who pays freight and carries risk in transit.",
    "test": "On a damaged shipment, the Incoterm on the order tells you who carried the risk at that point.",
    "see": [
      "partner-functions",
      "goods-issue",
      "schedule-line",
      "fob",
      "hts"
    ],
    "topics": [
      "products",
      "supply"
    ],
    "roles": [
      "solutions",
      "dc-capacity"
    ],
    "from": [
      "solutions-prep:incoterms",
      "datacenter-ops-prep:incoterms"
    ],
    "also": [
      {
        "from": "datacenter-ops-prep:incoterms",
        "term": "Incoterms 2020",
        "short": "Eleven ICC rules that set the seller's and buyer's tasks, costs, and the point where risk passes in international sales.",
        "more": "Seven for any mode (EXW, FCA, CPT, CIP, DAP, DPU, DDP) and four for sea and inland waterway (FAS, FOB, CFR, CIF). DPU replaced DAT.",
        "ex": "FCA Rotterdam: the seller hands the goods to the buyer's carrier in Rotterdam.",
        "vs": "Incoterms do not decide title, price, or payment.",
        "test": "Write the rule, the named place, and \"Incoterms 2020\"."
      }
    ]
  },
  {
    "id": "salesforce-case",
    "term": "Case",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "case",
      "cases"
    ],
    "short": "A Salesforce record for incoming customer feedback or a support issue that needs to be addressed.",
    "more": "A case keeps account details, contact information, and history together. Assignment rules route new cases to a person or a queue. Auto-response rules can confirm receipt by email.",
    "ex": "Case 00041872: \"PO 4500123 arrived 20 units short\", status New, origin Email.",
    "vs": "An opportunity is a potential sale moving through stages to Closed Won or Closed Lost. A case is a problem to resolve.",
    "test": "Issues on orders already placed are cases; new buying intent is an opportunity.",
    "see": [
      "salesforce-queue",
      "partner-functions",
      "incoterms"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:salesforce-case"
    ]
  },
  {
    "id": "salesforce-queue",
    "term": "Queue",
    "full": "",
    "topic": "products",
    "local": true,
    "match": [
      "queue",
      "queues",
      "escalation rule",
      "escalation rules"
    ],
    "short": "A Salesforce list of cases that a group of reps works from and picks up.",
    "more": "Assignment rules can route cases into a queue, and members work it from a list view. Escalation rules reroute a case, for example to a tier 2 queue, and notify someone when it stays open past a set age measured in business hours.",
    "ex": "Escalation rule: cases with status New older than 4 hours move to the `Strategic Accounts Tier 2` queue.",
    "vs": "An assignment rule routes a new case once. An escalation rule acts later, when a case is still open after a set time.",
    "test": "For strategic accounts, describe a dedicated queue plus an escalation rule so nothing waits unseen.",
    "see": [
      "salesforce-case",
      "delivery-block",
      "credit-memo-request"
    ],
    "topics": [
      "products"
    ],
    "roles": [
      "solutions"
    ],
    "from": [
      "solutions-prep:salesforce-queue"
    ]
  }
]);
