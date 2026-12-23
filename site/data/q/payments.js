// Quiz questions, primary topic Payment networks. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "pay-01",
    "t": "payments",
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "skip"
    },
    "q": "Which networks make up what Capital One calls its Global Payment Network?",
    "o": [
      "Visa, Mastercard, and American Express",
      "Zelle, the ACH network, and FedNow",
      "The Discover Network, the PULSE Network, Diners Club International, and Network Partners",
      "The Discover Network alone"
    ],
    "a": [
      2
    ],
    "e": "Capital One's 2025 annual report defines the Global Payment Network as the Discover Network, the PULSE Network, Diners Club International, and Network Partners, all acquired with Discover. It reports the network's services inside the Consumer Banking segment.",
    "w": [
      "These are other companies' networks. Capital One issues cards on Visa and Mastercard but does not own them.",
      "These move bank transfers and payments, not card transactions, and Capital One does not own them.",
      "",
      "PULSE and Diners Club International are also part of it."
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm",
    "from": [
      "analyst-prep:pay-01"
    ]
  },
  {
    "id": "pay-02",
    "t": "payments",
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "skip"
    },
    "q": "What kind of network is PULSE?",
    "o": [
      "A credit card network for premium travel cards",
      "A network of licensees that issue charge cards",
      "A mortgage servicing platform",
      "An electronic funds transfer network for debit and ATM transactions"
    ],
    "a": [
      3
    ],
    "e": "Capital One describes PULSE as an electronic funds transfer network, the kind that carries debit card and ATM transactions for banks and credit unions. The Discover Network processes credit and debit card transactions, and Diners Club International is a network of licensees that issue Diners Club cards or provide acceptance.",
    "w": [
      "That is closer to Diners Club. PULSE carries debit and ATM traffic.",
      "That describes Diners Club International.",
      "PULSE is a payment network, not a mortgage system.",
      ""
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm",
    "from": [
      "analyst-prep:pay-02"
    ]
  },
  {
    "id": "pay-03",
    "t": "payments",
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "skip"
    },
    "q": "In a four-party card network such as Visa or Mastercard, who are the four parties?",
    "o": [
      "Cardholder, issuer, acquirer, merchant",
      "Cardholder, network, regulator, merchant",
      "Issuer, acquirer, network, processor",
      "Bank, credit bureau, merchant, cardholder"
    ],
    "a": [
      0
    ],
    "e": "The cardholder gets a card from an issuing bank, the merchant gets card acceptance from an acquiring bank, and the network sits between the two banks. Capital One's annual report says that on four-party networks the issuer earns interchange fees, which acquirers include in what they charge merchants.",
    "w": [
      "",
      "The network runs the scheme, and a regulator is not a party to a transaction.",
      "This leaves out the cardholder and the merchant, the two ends of the payment.",
      "A credit bureau supplies data for lending decisions. It plays no part in a card transaction."
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm",
    "from": [
      "analyst-prep:pay-03"
    ]
  },
  {
    "id": "pay-04",
    "t": "payments",
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "skip"
    },
    "q": "Capital One issues a debit card on its own Global Payment Network. What does its annual report say Capital One earns on those transactions?",
    "o": [
      "Interchange set by Visa",
      "An issuer rate, because it describes its own network as a three-party network",
      "Nothing, because debit fees are banned",
      "A fee paid by the cardholder per transaction"
    ],
    "a": [
      1
    ],
    "e": "On four-party networks the issuing bank earns interchange set by the network. Capital One calls its Global Payment Network a three-party network, on which the bank earns an issuer rate instead of interchange. The report also says it has substantially completed moving its legacy debit cards onto that network.",
    "w": [
      "Visa sets interchange on its own network, not on Capital One's.",
      "",
      "Debit fees are not banned. Regulation II limits debit interchange for large issuers on networks the issuer does not own.",
      "Cardholders do not pay a per-purchase network fee in this model."
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm",
    "from": [
      "analyst-prep:pay-04"
    ]
  },
  {
    "id": "pay-05",
    "t": "payments",
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "skip"
    },
    "q": "What does the Federal Reserve's Regulation II cover?",
    "o": [
      "Credit card interest rates",
      "Mortgage underwriting standards",
      "Debit card interchange fees and debit transaction routing",
      "Credit card late fees"
    ],
    "a": [
      2
    ],
    "e": "Regulation II (Debit Card Interchange Fees and Routing) sets standards for whether a debit interchange fee is reasonable and proportional to the issuer's cost, and it bars issuers and networks from restricting debit transactions to fewer than two unaffiliated networks. It applies to debit, not credit, interchange.",
    "w": [
      "Regulation II does not cover credit cards or interest rates.",
      "Mortgage underwriting is set by lenders and investors such as Freddie Mac, not by Regulation II.",
      "",
      "Late fees are a credit card matter under other rules."
    ],
    "s": "https://www.federalreserve.gov/paymentsystems/regii-about.htm",
    "from": [
      "analyst-prep:pay-05"
    ]
  },
  {
    "id": "pay-06",
    "t": "payments",
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "skip"
    },
    "q": "A customer pays $100 by card. The merchant's acquirer passes on 1.80% interchange and 0.13% in network fees, and adds its own 0.40% markup. How much does the merchant receive?",
    "o": [
      "$98.20",
      "$97.80",
      "$99.60",
      "$97.67"
    ],
    "a": [
      3
    ],
    "e": "The merchant discount is everything the acquirer deducts: 1.80% + 0.13% + 0.40% = 2.33%, or $2.33 on $100. The merchant receives $97.67. The issuer receives the interchange part, $1.80; the network keeps its fee; the acquirer keeps its markup. Capital One's annual report notes that interchange is included in the charges merchants pay their acquirers.",
    "w": [
      "This deducts interchange only.",
      "This deducts 2.2%, which leaves out part of the fees.",
      "This deducts the acquirer markup only.",
      ""
    ],
    "s": "https://www.sec.gov/Archives/edgar/data/927628/000092762826000024/cof-20251231.htm",
    "from": [
      "analyst-prep:pay-06"
    ]
  },
  {
    "id": "pay-07",
    "t": "payments",
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "skip"
    },
    "q": "When did Capital One complete its acquisition of Discover Financial Services, and how was it paid for?",
    "o": [
      "May 18, 2025, in an all-stock transaction",
      "February 19, 2024, in cash",
      "December 18, 2024, in cash and stock",
      "It has not closed"
    ],
    "a": [
      0
    ],
    "e": "Capital One completed the acquisition on May 18, 2025. Its annual report calls it an all-stock transaction under a merger agreement dated February 19, 2024: each Discover share became 1.0192 Capital One shares, and Discover Bank merged into Capital One, N.A.",
    "w": [
      "",
      "February 19, 2024 is when the merger agreement was announced.",
      "December 18, 2024 is when the Delaware State Bank Commissioner approved it. It was all stock.",
      "It closed on May 18, 2025."
    ],
    "s": "https://capitalone.com/about/newsroom/capital-one-completes-acquisition-of-discover/",
    "from": [
      "analyst-prep:pay-07"
    ]
  },
  {
    "id": "pay-08",
    "t": "payments",
    "topics": [
      "payments"
    ],
    "roles": [
      "analyst"
    ],
    "imp": {
      "analyst": "skip"
    },
    "q": "The Regulation II rule text caps debit interchange for large issuers at 21 cents plus 5 basis points of the transaction, plus up to 1 cent for fraud prevention. What happened to that cap in October 2026?",
    "o": [
      "The Federal Reserve raised it to 30 cents",
      "The Eighth Circuit affirmed a judgment vacating the 21-cent cap; it does not take effect until the court issues its mandate",
      "It was extended to credit cards",
      "Nothing; it is unchanged and unchallenged"
    ],
    "a": [
      1
    ],
    "e": "On October 26, 2026 the US Court of Appeals for the Eighth Circuit affirmed a district court judgment vacating the 21-cent cap. The court's opinion says the vacatur takes effect when its mandate issues, so it did not change the fees charged that day. Say \"the rule text sets\" rather than \"the current cap is\", and check the status before an interview (checked 2026-12-23: no report of the mandate found). The cap applies to issuers with $10 billion or more in assets.",
    "w": [
      "No raise was announced. The cap was challenged in court.",
      "",
      "Regulation II covers debit only.",
      "The cap was vacated by the courts, pending the mandate."
    ],
    "s": "https://ecf.ca8.uscourts.gov/opndir/26/10/253000P.pdf",
    "from": [
      "analyst-prep:pay-08"
    ]
  }
]);
