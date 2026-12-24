// Term cards, primary topic Mortgage credit risk. A merged card keeps the other wording under also.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, zh/py/zhTw/zhSrc (Mandarin), from.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "id": "ltv",
    "term": "LTV",
    "full": "Loan-to-value ratio",
    "topic": "credit",
    "match": [
      "LTV",
      "loan-to-value"
    ],
    "short": "The loan amount divided by the property's value.",
    "ex": "$240,000 on a $300,000 home is 80% LTV.",
    "vs": "CLTV adds all loans on the property, such as a second lien.",
    "test": "Higher LTV means less equity and higher loss severity.",
    "see": [
      "dti",
      "fico"
    ],
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:ltv"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "dti",
    "term": "DTI",
    "full": "Debt-to-income ratio",
    "topic": "credit",
    "match": [
      "DTI",
      "debt-to-income"
    ],
    "short": "Monthly debt payments divided by gross monthly income.",
    "ex": "$2,700 of payments on $6,000 income is a 45% DTI.",
    "vs": "DTI measures ability to pay; LTV measures collateral cover.",
    "test": "Freddie Mac's loan-level data reports DTI and treats values above 65% as not available.",
    "see": [
      "ltv"
    ],
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:dti"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "fico",
    "term": "credit score",
    "topic": "credit",
    "match": [
      "credit score",
      "FICO",
      "VantageScore"
    ],
    "short": "A number, often 300 to 850, summarizing how likely a borrower is to repay.",
    "more": "For a loan sold to Fannie Mae or Freddie Mac, a lender may use Classic FICO or VantageScore 4.0, with one model for every borrower on the loan. VantageScore has been open to all approved lenders since September 9, 2026. FICO 10T is not accepted yet (FHFA page of October 2, 2026).",
    "ex": "Delinquency rates usually fall as scores rise.",
    "vs": "A score summarizes history; DTI and LTV describe this loan.",
    "test": "Compare risk by score band, not by average score.",
    "see": [
      "ltv",
      "dti"
    ],
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:fico"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "vintage",
    "term": "vintage",
    "topic": "credit",
    "match": [
      "vintage",
      "vintages"
    ],
    "local": true,
    "short": "The group of loans made in the same period, tracked together over time.",
    "ex": "Compare the 2024 and 2025 vintages at 12 months since origination.",
    "vs": "Calendar-month delinquency mixes loans of many ages.",
    "test": "Always compare vintages at the same age.",
    "see": [
      "roll-rate"
    ],
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:vintage"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "roll-rate",
    "term": "roll rate",
    "topic": "credit",
    "match": [
      "roll rate",
      "roll rates"
    ],
    "short": "The share of loans in one delinquency state that move to a worse state the next month.",
    "ex": "2 of 4 current loans became 30 days late: a 50% roll rate.",
    "vs": "A cure rate is the share that moves back to current.",
    "test": "Say how you treat loans that pay off or leave the data.",
    "see": [
      "vintage"
    ],
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:roll-rate"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "pd-lgd-ead",
    "term": "PD, LGD, EAD",
    "full": "Probability of default, loss given default, exposure at default",
    "topic": "credit",
    "match": [
      "PD",
      "LGD",
      "EAD",
      "expected loss"
    ],
    "local": true,
    "short": "Expected loss = PD x LGD x EAD.",
    "ex": "1.5% x 25% x $300 million = $1.125 million.",
    "vs": "LGD is a share of the exposure lost; severity is often used for the same idea in mortgages.",
    "test": "State each input with its unit.",
    "see": [
      "cecl"
    ],
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:pd-lgd-ead"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "cecl",
    "term": "CECL",
    "full": "Current expected credit loss",
    "topic": "credit",
    "match": [
      "CECL"
    ],
    "short": "The US accounting standard (ASU 2016-13) that reserves for all expected credit losses over a loan's contractual term.",
    "ex": "A lender books a reserve on the day a loan is made.",
    "vs": "The older incurred loss method waited for a loss to be probable.",
    "test": "CECL uses past events, current conditions, and reasonable and supportable forecasts.",
    "see": [
      "pd-lgd-ead"
    ],
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:cecl"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "crt",
    "term": "credit risk transfer",
    "topic": "credit",
    "match": [
      "credit risk transfer",
      "CRT",
      "STACR"
    ],
    "short": "Freddie Mac programs, such as STACR and ACIS, that pass part of mortgage credit risk to private investors.",
    "ex": "STACR notes lose principal when reference pool losses exceed set levels.",
    "vs": "Mortgage insurance covers single loans; CRT covers a pool.",
    "test": "Freddie Mac started CRT in 2013.",
    "see": [
      "pd-lgd-ead"
    ],
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-prep:crt"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "model-risk",
    "term": "model risk management",
    "topic": "credit",
    "match": [
      "model risk",
      "model validation"
    ],
    "short": "Controls over how models are built, validated, used, and monitored.",
    "more": "Banks follow the guidance of April 17, 2026 from the Federal Reserve, the OCC and the FDIC (SR 26-2, or OCC Bulletin 2026-13). It replaced the 2011 guidance, SR 11-7, and is aimed at banks with over $30 billion in assets. Generative and agentic AI are outside its scope. Freddie Mac and Fannie Mae follow FHFA's Advisory Bulletin 2013-07, with its supplement of December 2022 (AB 2022-03).",
    "ex": "An independent team tests a loss model before it is used for reserves.",
    "vs": "Model validation is one part; governance and monitoring are others.",
    "test": "Name the current guidance, SR 26-2, not SR 11-7. Then name what it asks for: validation, generally before first use, monitoring, a list of all models, and effective challenge (review by qualified people who did not build the model). For Freddie Mac, name FHFA's Advisory Bulletin 2013-07.",
    "see": [],
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst",
      "data-ai"
    ],
    "from": [
      "analyst-prep:model-risk"
    ],
    "imp": {
      "analyst": "more",
      "data-ai": "more"
    }
  },
  {
    "id": "score-cutoff",
    "term": "Score cutoff",
    "topic": "credit",
    "match": [
      "score cutoff",
      "score cutoffs",
      "cutoff score",
      "tiered cutoffs"
    ],
    "short": "The score at which a lender or a fraud system changes its decision, such as approve above 660 or block at 75 or more.",
    "more": "Tiered cutoffs add a middle band that goes to review or extra checks, so people spend time only where the model is unsure.",
    "ex": "Stripe Radar scores payments from 0 to 99: 75 or more is high risk and blocked by default, 65 to 74 is elevated risk and can go to a review queue.",
    "vs": "Raising a cutoff lowers losses but turns away good customers. The best cutoff balances the two in dollars.",
    "test": "Compare profit at each cutoff: approvals x (revenue per loan minus expected loss per loan).",
    "see": [
      "precision-recall",
      "vintage"
    ],
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:score-cutoff"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "precision-recall",
    "term": "Precision and recall",
    "topic": "credit",
    "match": [
      "precision and recall"
    ],
    "short": "Precision: of everything flagged, the share that really was fraud. Recall: of all the fraud, the share the model flagged.",
    "ex": "1,000 orders flagged, 200 of them fraud, 250 fraud orders in all: precision 200 / 1,000 = 20%, recall 200 / 250 = 80%.",
    "vs": "Lowering the cutoff usually raises recall and lowers precision.",
    "test": "Say what each error costs: a missed fraud order, or a good customer blocked or delayed.",
    "see": [
      "score-cutoff"
    ],
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "from": [
      "analyst-interview:precision-recall"
    ],
    "imp": {
      "analyst": "less"
    }
  }
]);
