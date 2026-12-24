// Term cards, primary topic Payment networks. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "interchange",
    "term": "interchange",
    "topic": "payments",
    "match": [
      "interchange",
      "interchange fee",
      "interchange fees"
    ],
    "short": "A fee paid by the merchant's bank to the card issuer on each card purchase, set by the network.",
    "ex": "In 2025 a debit purchase on a network such as Visa or Mastercard paid a big bank 23 cents on average, 0.44% of the sale, and a small bank 60 cents, 1.39% (Federal Reserve).",
    "vs": "Network fees go to the network, not the issuer.",
    "test": "Regulation II caps debit interchange for issuers with $10 billion or more in assets; an appeals court upheld the ruling against the 21-cent cap in October 2026. That takes effect only when its mandate issues, and in December 2026 the Federal Reserve asked for a new hearing, so the cap still applies for now (checked 2026-12-24). Check the docket before you quote it.",
    "see": [
      "four-party",
      "reg-ii"
    ],
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "from": [
      "analyst-prep:interchange"
    ]
  },
  {
    "id": "four-party",
    "term": "four-party network",
    "topic": "payments",
    "match": [
      "four-party",
      "three-party"
    ],
    "short": "A network where the issuer, acquirer, merchant, and cardholder are separate parties and the network sits between banks.",
    "ex": "Visa and Mastercard run four-party networks.",
    "vs": "In a three-party network, such as Discover's main card business, the network also issues cards and acquires merchants.",
    "test": "Capital One's 2025 10-K describes Discover Network's issuer rate as the three-party counterpart of interchange.",
    "see": [
      "interchange"
    ],
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "less"
    },
    "from": [
      "analyst-prep:four-party"
    ]
  },
  {
    "id": "reg-ii",
    "term": "Regulation II",
    "topic": "payments",
    "match": [
      "Regulation II",
      "Reg II",
      "Durbin"
    ],
    "short": "The Federal Reserve rule on debit card interchange fees and routing.",
    "ex": "The rule text caps large-issuer debit interchange at 21 cents plus 5 basis points, plus up to 1 cent for fraud prevention. On October 26, 2026 an appeals court agreed that this cap is void, which counts only from the day its mandate goes out. On December 10, 2026, the Federal Reserve asked the full court to hear the case again, so the cap still applies for now. Check the docket before an interview.",
    "vs": "It covers debit only, not credit.",
    "test": "Say 'the rule text sets' rather than 'the current cap is': an appeals court upheld the ruling against the cap in October 2026, but it takes effect only when its mandate issues, and the Federal Reserve has asked for a new hearing (checked 2026-12-24).",
    "see": [
      "interchange"
    ],
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "skip"
    },
    "from": [
      "analyst-prep:reg-ii"
    ]
  },
  {
    "id": "authorization",
    "term": "authorization",
    "topic": "payments",
    "match": [
      "authorization rate",
      "approval rate"
    ],
    "local": true,
    "short": "The issuer's approval or decline of a card transaction in real time.",
    "ex": "An authorization rate of 96% means 4 of every 100 attempts were declined.",
    "vs": "Settlement moves the money later.",
    "test": "Split declines by reason before calling a drop fraud.",
    "see": [
      "interchange"
    ],
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst",
      "support",
      "data-ai"
    ],
    "imp": {
      "analyst": "more",
      "support": "more",
      "data-ai": "less"
    },
    "from": [
      "analyst-prep:authorization"
    ]
  }
]);
