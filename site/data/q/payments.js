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
    "e": "Capital One's 2025 annual report defines the Global Payment Network as the Discover Network, the PULSE Network, Diners Club International, and Network Partners, all acquired with Discover. It reports the network's services inside the Consumer Banking segment. Its report for the third quarter of 2026 lists only the Discover Network, the PULSE Network and Diners Club.",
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
      "analyst": "less"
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
      "analyst": "less"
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
  },
  {
    "id": "pay-09",
    "t": "payments",
    "topics": ["payments"],
    "roles": ["analyst", "data-ai", "bi-ae", "solutions", "support", "pm", "devops"],
    "imp": { "analyst": "less", "data-ai": "less", "bi-ae": "less", "solutions": "less", "support": "less", "pm": "less", "devops": "less" },
    "q": "Since March 31, 2025, what do PCI DSS v4.0.1 requirements 6.4.3 and 11.6.1 ask of a merchant's payment pages?",
    "o": [
      "A yearly penetration test of every page on the merchant's public website and app",
      "An inventory of payment page scripts, each authorized, plus detection of changes",
      "Storing the full card number in an encrypted cookie in the shopper's browser",
      "A 3-D Secure challenge with a one-time code on every online card purchase"
    ],
    "a": [1],
    "e": "Requirement 6.4.3 asks for an inventory of the scripts on payment pages and an authorization for each one, and 11.6.1 asks for a way to detect changes or tampering on those pages. Both took effect on March 31, 2025, with 12.3.1 (targeted risk analysis). The SAQ A self-assessment, for merchants that fully outsource their payment page, dropped these two but added a check that the merchant's site is not open to script attacks. In support, a script change on a checkout page is now a compliance event, not just a bug.",
    "w": [
      "PCI DSS has testing rules, but these two requirements are about the scripts on payment pages, not a yearly test of the whole site.",
      "",
      "PCI DSS limits where card data may be stored; it never asks a merchant to keep the full card number in a cookie.",
      "3-D Secure is a separate protocol for checking online buyers, and PCI DSS does not require a code on every purchase."
    ],
    "s": "https://blog.pcisecuritystandards.org/important-updates-announced-for-merchants-validating-to-self-assessment-questionnaire-a",
    "from": ["industry-2026-12-23:pay-09"]
  },
  {
    "id": "pay-10",
    "t": "payments",
    "topics": ["payments"],
    "roles": ["analyst", "data-ai", "bi-ae", "solutions", "support", "pm", "devops"],
    "imp": { "analyst": "less", "data-ai": "less", "bi-ae": "less", "solutions": "less", "support": "less", "pm": "less", "devops": "less" },
    "q": "Since April 1, 2026, Visa's VAMP flags a US merchant as Excessive at a ratio of 1.5% or more with at least 1,500 counts in a month. Which merchant is flagged?",
    "o": [
      "Ratio 1.2%: 3,600 fraud reports and disputes on 300,000 online sales",
      "Ratio 1.6%: 1,120 fraud reports and disputes on 70,000 online sales",
      "Ratio 1.7%: 1,700 fraud reports and disputes on 100,000 online sales",
      "Ratio 2.0%: 900 fraud reports and disputes on 45,000 online sales"
    ],
    "a": [2],
    "e": "VAMP adds fraud reports (TC40) and disputes (TC15) and divides them by settled card-not-present transactions (TC05) for the month. A merchant is flagged only when it passes both lines: a ratio of 1.5% or more and at least 1,500 counts. Before April 1, 2026 the merchant line was 2.2% in the US, Canada, the EU and Asia Pacific. Disputes resolved through pre-dispute tools are left out, so those tools lower the ratio.",
    "w": [
      "1.2% is under the 1.5% line, even with many counts.",
      "1.6% is over the ratio line, but 1,120 counts is under the 1,500 minimum.",
      "",
      "2.0% is over the ratio line, but 900 counts is under the 1,500 minimum."
    ],
    "s": "https://corporate.visa.com/content/dam/VCOM/corporate/visa-perspectives/security-and-trust/documents/visa-acquirer-monitoring-program-fact-sheet-2025.pdf",
    "from": ["industry-2026-12-23:pay-10"]
  },
  {
    "id": "pay-11",
    "t": "payments",
    "topics": ["payments"],
    "roles": ["analyst", "data-ai", "bi-ae", "solutions", "support", "pm", "devops"],
    "imp": { "analyst": "more", "data-ai": "more", "bi-ae": "less", "solutions": "less", "support": "less", "pm": "less", "devops": "less" },
    "q": "A streaming service bills its customers every month. One customer's card is lost and reissued with a new number. Which stored credential keeps the next charge working without the customer doing anything?",
    "o": [
      "The old card number, kept in the merchant's own database along with its expiry date",
      "A gateway token from the merchant's payment gateway, usable only in that gateway",
      "A network token from the card network, which updates it when the card is reissued",
      "The one-time 3-D Secure code from the customer's first purchase, saved for later"
    ],
    "a": [2],
    "e": "A network token is a stand-in card number issued by the card network, for example Visa Token Service, and tied to one merchant or device. The network updates it when the card is reissued, so subscriptions keep billing. A vault or gateway token works only inside the system that issued it, which can lock a merchant to that gateway. Because the merchant never stores the real card number, tokens also shrink its PCI scope.",
    "w": [
      "The old number now declines, and storing card numbers widens the merchant's PCI scope.",
      "A gateway token works only in that gateway, and it is the network token, not this one, that the network updates when a card is reissued.",
      "",
      "A 3-D Secure code checks one purchase; it cannot be reused to pay later."
    ],
    "s": "https://www.spreedly.com/blog/how-does-payment-tokenization-work",
    "from": ["industry-2026-12-23:pay-11"]
  },
  {
    "id": "pay-12",
    "t": "payments",
    "topics": ["payments"],
    "roles": ["analyst", "data-ai", "bi-ae", "solutions", "support", "pm", "devops"],
    "imp": { "analyst": "more", "data-ai": "more", "bi-ae": "less", "solutions": "less", "support": "less", "pm": "less", "devops": "less" },
    "q": "Which statement about the GENIUS Act, the US payment stablecoin law approved on July 18, 2025, is right?",
    "o": [
      "Issuers may pay holders interest on their coins if they disclose the rate every month",
      "It takes effect by January 18, 2027, and requires reserves of at least 1 to 1",
      "It took effect on signing, and the FDIC insures each holder's coins up to $250,000",
      "It splits the oversight of all crypto trading between the SEC and the CFTC from 2026"
    ],
    "a": [1],
    "e": "The law lets only permitted issuers offer payment stablecoins in the US. It requires reserves of at least 1 to 1 in safe assets with a published monthly reserve report, the technical ability to block, freeze and reject illegal transactions, and a ban on paying holders interest or yield just for holding the coin. It takes effect on the earlier of 18 months after enactment (January 18, 2027) or 120 days after the regulators' final rules. From July 18, 2028, exchanges may not offer a non-permitted stablecoin to people in the US.",
    "w": [
      "The law bans issuers from paying holders interest or yield just for holding the coin.",
      "",
      "It takes effect by January 18, 2027, not on signing, and the FDIC's rule says reserve deposits give holders no pass-through deposit insurance.",
      "That was the aim of a different bill, the CLARITY Act, which failed a Senate vote on September 15, 2026."
    ],
    "s": "https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm",
    "from": ["industry-2026-12-23:pay-12"]
  },
  {
    "id": "pay-13",
    "t": "payments",
    "topics": ["payments"],
    "roles": ["analyst", "data-ai", "bi-ae", "solutions", "support", "pm", "devops"],
    "imp": { "analyst": "more", "data-ai": "more", "bi-ae": "less", "solutions": "less", "support": "less", "pm": "less", "devops": "less" },
    "q": "As of December 2026, which statement about federal buy now, pay later (BNPL) rules is right?",
    "o": [
      "The CFPB's 2024 BNPL rule took full effect in 2025 and now covers every pay-in-4 loan",
      "The CFPB withdrew its 2024 rule treating BNPL lenders like card issuers on May 12, 2025",
      "Federal law exempts BNPL loans from all Truth in Lending disclosures, so none are given",
      "A stricter CFPB rule for BNPL lenders replaced the 2024 rule and took full effect in 2026"
    ],
    "a": [1],
    "e": "The CFPB's 2024 interpretive rule said BNPL lenders must give the dispute and refund rights of credit card issuers. The CFPB withdrew it on May 12, 2025, with other guidance documents. So there is no federal BNPL-specific dispute rule now, and states such as New York are filling the gap. Regulation Z, which carries out the Truth in Lending Act, is still in force.",
    "w": [
      "The rule was withdrawn on May 12, 2025, so it does not apply.",
      "",
      "Truth in Lending disclosures still apply; Affirm's annual report says they apply to its loans.",
      "No federal BNPL rule replaced it; states such as New York are filling the gap."
    ],
    "s": "https://www.consumerfinance.gov/compliance/compliance-resources/consumer-cards-resources/buy-now-pay-later-bnpl-products/",
    "from": ["industry-2026-12-23:pay-13"]
  }
]);
