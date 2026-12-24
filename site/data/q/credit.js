// Quiz questions, primary topic Mortgage credit risk. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "cr-01",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A buyer pays $400,000 for a home that appraises at $380,000 and takes a $342,000 first mortgage. What is the original loan-to-value ratio, as Freddie Mac's loan-level dataset defines it?",
    "o": [
      "85.5%",
      "80.0%",
      "95.0%",
      "90.0%"
    ],
    "a": [
      3
    ],
    "e": "For a purchase, the dataset divides the loan amount by the lesser of the sales price and the appraised value. The lesser is $380,000, so LTV = $342,000 / $380,000 = 90.0%.",
    "w": [
      "This divides by the $400,000 price. The definition uses the lower of price and appraisal.",
      "This is a common LTV threshold, not this loan's ratio.",
      "95% has no basis in these numbers.",
      ""
    ],
    "s": "https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf",
    "from": [
      "analyst-prep:cr-01"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "cr-02",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "The same borrower also takes a $38,000 second mortgage at closing. What changes?",
    "o": [
      "The CLTV is 100%, while the LTV of the first mortgage stays 90%",
      "The LTV rises to 100%",
      "Nothing, because second liens are not counted anywhere",
      "The DTI falls"
    ],
    "a": [
      0
    ],
    "e": "CLTV, combined loan-to-value, puts all known loans secured by the property at origination in the numerator: ($342,000 + $38,000) / $380,000 = 100%. LTV looks at the first mortgage alone. A CLTV can never be below the LTV; the dataset reports such a value as not available.",
    "w": [
      "",
      "LTV covers only the loan being measured, the first mortgage.",
      "CLTV exists to count them.",
      "A second loan adds a payment, so DTI rises, not falls."
    ],
    "s": "https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf",
    "from": [
      "analyst-prep:cr-02"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "cr-03",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A borrower earns $6,000 a month. The new mortgage payment, with taxes and insurance, is $1,600. A car loan costs $400 and minimum card payments are $100 a month. What is the debt-to-income ratio?",
    "o": [
      "26.7%",
      "35.0%",
      "41.7%",
      "8.3%"
    ],
    "a": [
      1
    ],
    "e": "The dataset defines DTI as total monthly debt expense, including the housing payment, divided by total monthly income: ($1,600 + $400 + $100) / $6,000 = $2,100 / $6,000 = 35.0%.",
    "w": [
      "This is the housing payment alone. DTI counts all monthly debt.",
      "",
      "41.7% would need $2,500 of monthly debt.",
      "This leaves out the housing payment."
    ],
    "s": "https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf",
    "from": [
      "analyst-prep:cr-03"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "cr-04",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In Freddie Mac's loan-level dataset, a loan shows Current Loan Delinquency Status `02`. What does that mean?",
    "o": [
      "Two payments made",
      "Paid off",
      "60 to 89 days delinquent",
      "In foreclosure"
    ],
    "a": [
      2
    ],
    "e": "The status counts 30-day buckets from the due date of the last paid installment: 00 is current or under 30 days late, 01 is 30 to 59 days, 02 is 60 to 89 days, 03 is 90 to 119 days, and so on. RA marks a REO acquisition. Serious delinquency is usually 90 days or more.",
    "w": [
      "The code counts delinquency, not payments made.",
      "A payoff is a Zero Balance Code (01), not a delinquency status.",
      "",
      "Foreclosure is not a status bucket. A loan that ends in REO shows RA."
    ],
    "s": "https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf",
    "from": [
      "analyst-prep:cr-04"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "cr-05",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A defaulted loan has $200,000 unpaid at removal. The property sells for net proceeds of $150,000. Delinquent interest is $8,000, other costs are $15,000, and mortgage insurance pays $20,000. Following Freddie Mac's illustrative loss formula, what is the loss severity?",
    "o": [
      "25.0%",
      "50.0%",
      "36.5%",
      "26.5%"
    ],
    "a": [
      3
    ],
    "e": "Loss = unpaid balance - net sale proceeds + delinquent interest + costs - MI proceeds = $200,000 - $150,000 + $8,000 + $15,000 - $20,000 = $53,000. Severity = loss / unpaid balance = $53,000 / $200,000 = 26.5%.",
    "w": [
      "This counts only the balance minus the sale proceeds and leaves out interest, costs, and MI.",
      "This has no basis in the formula.",
      "This leaves out the $20,000 MI recovery.",
      ""
    ],
    "s": "https://capitalmarkets.freddiemac.com/crt/docs/pdfs/single-family-crt-handbook.pdf",
    "from": [
      "analyst-prep:cr-05"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "cr-06",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A loan has a 2% probability of default, a 30% loss given default, and $250,000 exposure at default. What is its expected loss?",
    "o": [
      "$1,500",
      "$5,000",
      "$75,000",
      "$15,000"
    ],
    "a": [
      0
    ],
    "e": "Expected loss = PD x LGD x EAD = 0.02 x 0.30 x $250,000 = $1,500. The three parts answer three questions: how likely is default, what share is lost if it happens, and how much is owed at that time.",
    "w": [
      "",
      "This is PD x EAD, which assumes nothing is recovered.",
      "This is LGD x EAD, the loss if the loan defaults for sure.",
      "This is ten times the right value."
    ],
    "s": "https://www.bis.org/committees/bcbs/basel-framework/standard/cre/35/inforce/2023-01-01/published/2020-03-27",
    "from": [
      "analyst-prep:cr-06"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "cr-07",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "What is the difference between Freddie Mac's STACR and ACIS programs?",
    "o": [
      "STACR covers multifamily loans and ACIS covers single-family loans",
      "STACR transfers credit risk by selling notes to capital markets investors; ACIS transfers it through insurance policies with (re)insurers",
      "STACR is an underwriting system and ACIS is a servicing system",
      "They are two names for the same transaction"
    ],
    "a": [
      1
    ],
    "e": "Both are credit risk transfer vehicles on a reference pool of mortgages. In STACR, a trust issues unsecured, non-guaranteed notes whose payments depend on the pool's performance. In ACIS, Freddie Mac pays premiums to insurers and reinsurers in exchange for claim coverage on part of the pool's losses.",
    "w": [
      "Both are described in Freddie Mac's single-family credit risk transfer handbook.",
      "",
      "Loan Product Advisor is the underwriting system. STACR and ACIS move credit risk to others.",
      "One sells notes, the other buys insurance."
    ],
    "s": "https://capitalmarkets.freddiemac.com/crt/docs/pdfs/single-family-crt-handbook.pdf",
    "from": [
      "analyst-prep:cr-07"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "cr-08",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In a STACR deal, losses on the reference pool hit the classes in what order?",
    "o": [
      "The senior class A first",
      "All classes share each loss equally",
      "From the bottom up: B-3 first, then B-2, B-1, M-2, M-1, and the senior classes last",
      "The order the notes were sold in"
    ],
    "a": [
      2
    ],
    "e": "Credit losses are allocated bottom up, so the most junior class absorbs them first and the senior class last. That is why junior classes pay higher spreads.",
    "w": [
      "The senior class is protected by every class below it, so it is hit last.",
      "Sharing equally would remove the reason to have classes.",
      "",
      "Sale order does not set loss priority."
    ],
    "s": "https://capitalmarkets.freddiemac.com/crt/docs/pdfs/single-family-crt-handbook.pdf",
    "from": [
      "analyst-prep:cr-08"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "cr-09",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "What is Loan Product Advisor?",
    "o": [
      "Freddie Mac's loan-level performance dataset",
      "A consumer website that compares mortgage rates",
      "FHFA's capital rule",
      "Freddie Mac's automated underwriting system"
    ],
    "a": [
      3
    ],
    "e": "Freddie Mac's credit risk transfer handbook calls Loan Product Advisor (LPA) its automated underwriting system. Its standards include minimum credit scores, maximum debt-to-income and loan-to-value ratios, and no risky products such as interest-only or no-documentation loans.",
    "w": [
      "That is the Single-Family Loan-Level Dataset.",
      "LPA is used by lenders to underwrite loans, not by consumers to shop.",
      "FHFA's capital rule is the Enterprise Regulatory Capital Framework.",
      ""
    ],
    "s": "https://capitalmarkets.freddiemac.com/crt/docs/pdfs/single-family-crt-handbook.pdf",
    "from": [
      "analyst-prep:cr-09"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "cr-10",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Under FHFA Advisory Bulletin AB 2013-07, which set of activities makes up model validation?",
    "o": [
      "Re-running the model on the same data to confirm the same output",
      "Conceptual review, checks that it works as built, benchmarks and back-tests",
      "Approval of the model by the developer who built and tested it",
      "A yearly check of the model's run time and its computing cost"
    ],
    "a": [
      1
    ],
    "e": "The bulletin says validation typically includes an independent review of logical and conceptual soundness, confirmation of proper operation, comparison against competing models, and comparison of predictions with later outcomes. New and significantly changed models should be validated independently before production. For banks, SR 26-2, which replaced SR 11-7 on April 17, 2026, also says validation generally comes before a model's first use.",
    "w": [
      "Re-running proves only that the code repeats itself.",
      "",
      "Validation must be independent of the developer.",
      "Run time is an operations measure, not validation."
    ],
    "s": "https://www.fhfa.gov/advisory-bulletin/ab-2013-07",
    "from": [
      "analyst-prep:cr-10"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "cr-11",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "How does FHFA Advisory Bulletin AB 2013-07 define model risk?",
    "o": [
      "The risk that a model runs too slowly",
      "The risk that a regulator rejects a model",
      "The risk of loss from model errors or from the incorrect use or application of model output",
      "The risk that interest rates change"
    ],
    "a": [
      2
    ],
    "e": "The bulletin defines model risk as the risk of loss from model errors or from the incorrect use or application of model output. It can be reduced, not eliminated. So a correct model used for the wrong purpose is also model risk. For banks, SR 26-2 replaced SR 11-7 on April 17, 2026.",
    "w": [
      "Speed is not part of the definition.",
      "Rejection by a regulator is a consequence, not the definition.",
      "",
      "That is interest rate risk, a different risk type."
    ],
    "s": "https://www.fhfa.gov/advisory-bulletin/ab-2013-07",
    "from": [
      "analyst-prep:cr-11"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "cr-12",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "What does FHFA's Enterprise Regulatory Capital Framework set for Fannie Mae and Freddie Mac?",
    "o": [
      "Mortgage interest rates",
      "Servicer pay",
      "Conforming loan limits",
      "Risk-based and leverage capital requirements"
    ],
    "a": [
      3
    ],
    "e": "FHFA's final rule, published December 17, 2020 and effective February 16, 2021, establishes risk-based and leverage capital requirements for the two Enterprises.",
    "w": [
      "Neither FHFA nor the Enterprises set market mortgage rates.",
      "The rule is about capital, not servicing compensation.",
      "FHFA sets loan limits separately each year.",
      ""
    ],
    "s": "https://fhfa.gov/regulation/federal-register/final-rule/enterprise-regulatory-capital-framework-final-rule",
    "from": [
      "analyst-prep:cr-12"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "cr-13",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "You load Freddie Mac's loan-level performance file and see a Zero Balance Code of `01` on a loan. What happened?",
    "o": [
      "The loan was prepaid or matured",
      "The loan went to REO",
      "The loan is 30 days late",
      "The data is missing"
    ],
    "a": [
      0
    ],
    "e": "Zero Balance Codes record why a loan's balance went to zero: 01 prepaid or matured, 02 third-party sale, 03 short sale or charge-off, 09 REO disposition, 15 whole loan sale, 16 reperforming loan securitization, 96 confirmed defect. Codes 02, 03, 09, and 15 are the ones with a calculated actual loss.",
    "w": [
      "",
      "REO disposition is code 09.",
      "Lateness is the delinquency status field, not the zero balance code.",
      "Missing values have their own codes; 01 is a payoff."
    ],
    "s": "https://www.freddiemac.com/fmac-resources/research/pdf/general_user_guide_july_2026.pdf",
    "from": [
      "analyst-prep:cr-13"
    ],
    "imp": {
      "analyst": "skip"
    }
  },
  {
    "id": "cr-14",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Under CECL (FASB ASU 2016-13, Topic 326), what does a lender reserve for on a loan it holds?",
    "o": [
      "Only losses that have already been incurred at the reporting date",
      "All expected credit losses over the contractual term of the asset",
      "Losses expected in the next 12 months only",
      "Nothing until the borrower is 90 days late"
    ],
    "a": [
      1
    ],
    "e": "The ASU replaced the incurred loss method with one that reflects expected credit losses. FASB's summary says an organization measures all expected credit losses for assets held at the reporting date, over the contractual term, using past events, current conditions, and reasonable and supportable forecasts. People often call this lifetime expected loss.",
    "w": [
      "That is the incurred loss method CECL replaced.",
      "",
      "A 12-month horizon belongs to a stage of the international IFRS 9 standard, not to CECL.",
      "CECL reserves from the day the loan is recorded, not after delinquency."
    ],
    "s": "https://storage.fasb.org/FASB_in_Focus_Credit_Losses_(6-16).pdf",
    "from": [
      "analyst-prep:cr-14"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "cr-15",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "FHFA set the 2027 baseline conforming loan limit for one-unit properties in most of the US at $855,400. A borrower in such an area needs a $900,000 first mortgage on a one-unit home. What does that mean for Freddie Mac?",
    "o": [
      "Freddie Mac can buy it as a standard conforming loan",
      "The limit applies only to refinances",
      "It is above the conforming limit for that area, so it is a jumbo loan that Freddie Mac cannot buy as conforming",
      "The limit applies only to multifamily loans"
    ],
    "a": [
      2
    ],
    "e": "The conforming loan limit is the largest loan Fannie Mae and Freddie Mac may acquire. FHFA announced on 2026-11-24 that the 2027 one-unit baseline is $855,400, up $22,650 from $832,750 in 2026 (checked 2026-12-23; FHFA sets a new limit each November). High-cost areas have higher limits.",
    "w": [
      "$900,000 is above the $855,400 baseline.",
      "The limit applies to purchases and refinances alike.",
      "",
      "The one-unit limit is for single-family homes."
    ],
    "s": "https://www.fhfa.gov/news/news-release/fhfa-announces-conforming-loan-limit-for-2027",
    "from": [
      "analyst-prep:cr-15"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-cr-01",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A lender compares three score cutoffs. Each loan is $1,000 and earns $60 of revenue, and a defaulted loan loses the full $1,000. Which cutoff earns the most, before other costs?",
    "x": "cutoff   approved loans   loss rate\n640         10,000          3.0%\n660          9,200          2.4%\n680          8,000          2.0%",
    "o": [
      "640, because it approves the most loans",
      "660",
      "680, because it has the lowest loss rate",
      "All three earn the same"
    ],
    "a": [
      1
    ],
    "e": "Profit = loans x ($60 revenue - loss rate x $1,000). At 640: 10,000 x ($60 - $30) = $300,000. At 660: 9,200 x ($60 - $24) = $331,200. At 680: 8,000 x ($60 - $20) = $320,000. Raising the cutoff lowers both the number of approvals and the loss rate, and the best cutoff balances the two. The OCC's credit card booklet says that when scores are used to grant credit, quality is controlled by setting the cutoff score based on the desired loss rate.",
    "w": [
      "The most approvals, but losses take half of the revenue: $300,000 of profit.",
      "",
      "The lowest loss rate, but it turns away too many good loans: $320,000 of profit.",
      "They differ: $300,000, $331,200 and $320,000."
    ],
    "s": "https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/credit-card-lending/pub-ch-credit-card.pdf",
    "from": [
      "analyst-interview:ana-cr-01"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-cr-02",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A fraud model flags orders with a score of 80 or more. Last month it flagged 1,000 orders, and 200 of them were fraud. There were 250 fraud orders in all. What are the model's precision and recall at this cutoff?",
    "o": [
      "Precision 80%, recall 20%",
      "Precision 20%, recall 80%",
      "Precision 25%, recall 80%",
      "Precision 20%, recall 20%"
    ],
    "a": [
      1
    ],
    "e": "Precision = true positives / (true positives + false positives) = 200 / 1,000 = 20%: one flag in five is fraud. Recall = true positives / (true positives + false negatives) = 200 / 250 = 80%: the model catches four in five fraud orders. Lowering the cutoff usually raises recall and lowers precision. The business picks the point by comparing the cost of missed fraud with the cost of blocking or reviewing good orders.",
    "w": [
      "Swapped. Precision divides by the flags (1,000), recall by all the fraud (250).",
      "",
      "250 / 1,000 mixes the total fraud count with the flags. Precision is 200 / 1,000.",
      "Recall divides the 200 caught by the 250 fraud orders in all: 80%."
    ],
    "s": "https://scikit-learn.org/stable/modules/model_evaluation.html",
    "from": [
      "analyst-interview:ana-cr-02"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-cr-03",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A payments team uses two cutoffs on a fraud score from 0 to 99: block at 75 or more, send 65 to 74 to manual review, and allow everything below 65. Why use two cutoffs instead of one?",
    "o": [
      "Two cutoffs catch all fraud",
      "The middle band is too risky to allow and too likely to be good to block, so people review it, which keeps both fraud losses and wrongly declined customers lower than one cutoff could",
      "Manual review is free, so more review is always better",
      "Regulators require exactly two cutoffs"
    ],
    "a": [
      1
    ],
    "e": "Stripe Radar works this way by default. Each payment gets a risk score from 0 to 99; 65 or above is elevated risk and 75 or above is high risk. High risk payments are blocked by default, and elevated risk payments are allowed by default and can be sent to a review queue. Tiers let you spend review time only where the model is unsure.",
    "w": [
      "No cutoff catches all fraud. Some fraud always scores low.",
      "",
      "Review costs staff time and delays good customers, so the band is kept narrow.",
      "No such rule exists. The bands are a business choice."
    ],
    "s": "https://docs.stripe.com/radar/transaction-risk-prevention",
    "from": [
      "analyst-interview:ana-cr-03"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-cr-04",
    "t": "credit",
    "topics": [
      "credit"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Losses on this quarter's new loans look lower than on loans made a year ago. Before you say underwriting improved, what do you compare?",
    "o": [
      "Total losses this quarter against the same quarter last year",
      "Each group of loans at the same number of months since it was made, in a vintage chart, because new loans have had less time to go bad",
      "Losses as a share of all loans outstanding today",
      "The approval rate in each quarter"
    ],
    "a": [
      1
    ],
    "e": "The OCC's credit card booklet describes vintage analysis as grouping loans by the period they were made, such as a quarter, and comparing each vintage with the others at a similar time on book. It calls vintage tables and charts the most fundamental and indispensable model and portfolio management tools. A loan made last month cannot have defaulted yet, so it always looks good.",
    "w": [
      "Totals mix loans of every age and size. A growing book can lose more dollars even when quality improves.",
      "",
      "Fast growth adds many new loans to the denominator that have not had time to default, which pulls the rate down.",
      "The approval rate says who got a loan, not how they paid."
    ],
    "s": "https://www.occ.gov/publications-and-resources/publications/comptrollers-handbook/files/credit-card-lending/pub-ch-credit-card.pdf",
    "from": [
      "analyst-interview:ana-cr-04"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "cr-16",
    "t": "credit",
    "topics": ["credit"],
    "roles": ["analyst", "data-ai", "bi-ae", "solutions", "support", "pm", "devops"],
    "imp": { "analyst": "more", "data-ai": "more", "bi-ae": "less", "solutions": "less", "support": "less", "pm": "less", "devops": "less" },
    "q": "On April 17, 2026, SR 26-2 replaced SR 11-7 as the model risk guidance for banks. Which statement about it is right?",
    "o": [
      "It covers generative and agentic AI models in full and asks for a yearly validation of each",
      "It leaves generative and agentic AI out of its scope and keeps validation, generally before first use",
      "It is an enforceable rule for every credit union, and NCUA examiners apply it at each exam",
      "It ends the validation of vendor models, because vendors will not share their code or data"
    ],
    "a": [1],
    "e": "SR 26-2, from the Federal Reserve, the OCC and the FDIC, supersedes SR 11-7 and is aimed at banks with more than $30 billion in assets. It says generative and agentic AI models are novel and rapidly evolving, so they are not within its scope; each bank's own governance should cover them. It keeps effective challenge, validation that generally occurs before a model's first use, ongoing monitoring, an inventory, documentation and the validation of vendor models. It does not set enforceable standards, and the NCUA did not sign it.",
    "w": [
      "Generative and agentic AI models are outside its scope.",
      "",
      "It is guidance, not an enforceable rule, and the NCUA did not sign it, so it does not bind credit unions such as Navy Federal.",
      "It still expects vendor models to be validated, even when the vendor will not share its code or data."
    ],
    "s": "https://www.federalreserve.gov/supervisionreg/srletters/SR2602a1.pdf",
    "from": ["industry-2026-12-23:cr-16"]
  },
  {
    "id": "cr-17",
    "t": "credit",
    "topics": ["credit"],
    "roles": ["analyst", "data-ai", "bi-ae", "solutions", "support", "pm", "devops"],
    "imp": { "analyst": "more", "data-ai": "more", "bi-ae": "less", "solutions": "less", "support": "less", "pm": "less", "devops": "less" },
    "q": "A lender's credit model declines a card applicant. Which reason on the adverse action notice meets Regulation B?",
    "o": [
      "You failed to achieve a qualifying score on our credit scoring system",
      "Your application did not meet our internal standards or policies",
      "Too many recent inquiries for new credit on your credit report",
      "Our automated model reviewed your file and decided not to approve"
    ],
    "a": [2],
    "e": "Regulation B, in section 1002.9, requires a written notice within 30 days of a completed application, with the specific principal reasons for the decision or the applicant's right to get them. It says that reasons such as \"internal standards or policies\" or \"failed to achieve a qualifying score\" are not specific enough. So a credit model needs reason codes: the inputs that pushed the score down most, mapped to plain reasons. The 2026 Regulation B rule did not change these notice rules.",
    "w": [
      "Regulation B says that failing to reach a qualifying score is not a specific enough reason.",
      "Regulation B says that \"internal standards or policies\" is not a specific enough reason.",
      "",
      "It gives no reason at all: saying that a model decided is not a specific principal reason."
    ],
    "s": "https://www.law.cornell.edu/cfr/text/12/1002.9",
    "from": ["industry-2026-12-23:cr-17"]
  },
  {
    "id": "cr-18",
    "t": "credit",
    "topics": ["credit"],
    "roles": ["analyst", "data-ai", "bi-ae", "solutions", "support", "pm", "devops"],
    "imp": { "analyst": "more", "data-ai": "more", "bi-ae": "less", "solutions": "less", "support": "less", "pm": "less", "devops": "less" },
    "q": "FinCEN's study of December 18, 2026 looked at identity-related suspicious activity reports from 2019 to 2025. Which type grew fastest?",
    "o": [
      "Synthetic identity fraud, which passed 1 million labeled reports in 2025",
      "Account takeover, up 425% in value since 2019, to about $25 billion in 2025",
      "Deepfake fraud, which was named in most identity-related reports in 2025",
      "None: identity-related reports fell to under 10% of all reports filed in 2025"
    ],
    "a": [1],
    "e": "In 2025 FinCEN received about 5 million Bank Secrecy Act reports covering about $950 billion of suspicious activity. About 2.3 million of them (46%), worth about $319 billion, involved identity. Account takeover, a criminal getting into a real customer's account, grew fastest: up 268.5% in reports and 425% in value since 2019, with about 237,000 reports and $25.14 billion in 2025. Only about 450 reports used the deepfake key term, and about 2,000 were labeled synthetic identity.",
    "w": [
      "Only about 2,000 reports were labeled synthetic identity in 2025, down from about 4,500 in 2023.",
      "",
      "Only about 450 reports in 2025 used the deepfake key term.",
      "Identity was involved in about 46% of the 2025 reports, worth about $319 billion."
    ],
    "s": "https://www.fincen.gov/sites/default/files/100/FTA-Fraud-Dominates-Threat-Landscape.pdf",
    "from": ["industry-2026-12-23:cr-18"]
  },
  {
    "id": "cr-19",
    "t": "credit",
    "topics": ["credit"],
    "roles": ["analyst", "data-ai", "bi-ae", "solutions", "support", "pm", "devops"],
    "imp": { "analyst": "less", "data-ai": "less", "bi-ae": "less", "solutions": "less", "support": "less", "pm": "less", "devops": "less" },
    "q": "Which statement about the CFPB's Section 1071 final rule of May 1, 2026, on small business lending data, is right?",
    "o": [
      "One compliance date, January 1, 2028, for lenders with 1,000 or more covered loans in each of two years",
      "The largest lenders had to report from October 1, 2024, and all other lenders by January 1, 2026",
      "It covers lenders with 100 or more covered loans, and a small business has $5 million or less in revenue",
      "Lenders must report the denial reasons and the pricing of every small business application they decide"
    ],
    "a": [0],
    "e": "The 2023 rule's dates (October 1, 2024 for the largest lenders, then April 1, 2025 and January 1, 2026) were pushed back twice. The final rule of May 1, 2026, effective June 30, 2026, sets one compliance date for every covered lender, January 1, 2028. It covers only lenders with at least 1,000 covered loans in each of two consecutive years (it was 100), defines a small business as one with $1 million or less in gross annual revenue (it was $5 million), and drops several data points, among them denial reasons and pricing.",
    "w": [
      "",
      "Those were the 2023 rule's dates; they were pushed back, and the 2026 rule replaced them with January 1, 2028.",
      "Those were the 2023 rule's lines; the 2026 rule raised the loan count to 1,000 and lowered the revenue line to $1 million.",
      "The 2026 rule dropped denial reasons and pricing from the data that lenders must report."
    ],
    "s": "https://www.govinfo.gov/content/pkg/FR-2026-05-01/pdf/2026-08494.pdf",
    "from": ["industry-2026-12-23:cr-19"]
  },
  {
    "id": "cr-20",
    "t": "credit",
    "topics": ["credit"],
    "roles": ["analyst", "data-ai", "bi-ae", "solutions", "support", "pm", "devops"],
    "imp": { "analyst": "less", "data-ai": "less", "bi-ae": "less", "solutions": "less", "support": "less", "pm": "less", "devops": "less" },
    "q": "As of December 2026, which statement about the credit scores that Fannie Mae and Freddie Mac accept on mortgages is right?",
    "o": [
      "Lenders may choose VantageScore 4.0 or Classic FICO, and use one model for all borrowers on a loan",
      "Classic FICO was retired on September 9, 2026, and FICO 10T is now required on every new loan",
      "Lenders may mix models, such as VantageScore 4.0 for one borrower and Classic FICO for the co-borrower",
      "Lenders need a report from only one credit bureau, as long as they use VantageScore 4.0 for it"
    ],
    "a": [0],
    "e": "On July 8, 2025 FHFA let lenders choose VantageScore 4.0 or Classic FICO, both under the tri-merge requirement (reports from all three credit bureaus). VantageScore 4.0 began a limited rollout on April 22, 2026 and opened to all approved lenders on September 9, 2026. Classic FICO has no announced retirement date, FICO 10T is not currently eligible for delivery, and lenders must use one model for all borrowers on a loan. A move to two bureaus is tied to retiring Classic FICO.",
    "w": [
      "",
      "Classic FICO has no announced retirement date, and FICO 10T is not currently eligible for delivery.",
      "Lenders must use one model for all borrowers on a loan.",
      "The tri-merge requirement, with reports from all three bureaus, stays."
    ],
    "s": "https://www.fhfa.gov/policy/credit-scores",
    "from": ["industry-2026-12-23:cr-20"]
  }
]);
