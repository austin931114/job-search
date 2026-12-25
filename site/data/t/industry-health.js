// Term cards, topic Industry knowledge (healthcare and health data). Facts from research/41-industry-knowledge-2026-12-23.md.
// The site already has cards for hipaa, phi, fhir, hl7-v2, ehr, business-associate-agreement and de-identification, so these five add the business
// and payment terms that the study section "Healthcare data and privacy rules" leaves out.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  { "id": "medical-loss-ratio", "term": "medical loss ratio (MLR)", "topic": "industry", "topics": ["industry"],
    "roles": ["analyst", "bi-ae", "data-ai", "support", "solutions"],
    "imp": { "analyst": "more", "bi-ae": "more", "data-ai": "more", "support": "less", "solutions": "less" },
    "match": ["MLR", "medical loss ratio", "medical care ratio"],
    "short": "The share of premium dollars that a health insurer spends on care and quality improvement. By US law it must be at least 80% in the individual and small group markets, and 85% in the large group market and in Medicare Advantage.",
    "ex": "UnitedHealth's own version, the medical care ratio, was 89.1% for 2025, which left about 11 cents of each premium dollar for everything else (company results, January 2026).",
    "vs": "The medical care ratio is the insurer's own number for investors: medical costs divided by premiums. The legal MLR adds adjustments, and a plan below the floor pays rebates, or in Medicare Advantage pays CMS back.",
    "test": "When medical costs rise faster than premiums, the ratio goes up and profit goes down. Say that direction before you give any number.",
    "see": ["value-based-care", "risk-adjustment"], "from": ["industry-2026-12-23:medical-loss-ratio"] },
  { "id": "value-based-care", "term": "value-based care", "topic": "industry", "topics": ["industry"],
    "roles": ["data-ai", "support", "bi-ae", "analyst", "solutions"],
    "imp": { "data-ai": "more", "support": "more", "bi-ae": "more", "analyst": "less", "solutions": "less" },
    "match": ["value-based care", "capitation", "PMPM", "per member per month"],
    "short": "Paying providers for results and total cost instead of for each service, often as capitation: a fixed amount per member per month (PMPM).",
    "ex": "Optum Health takes on the cost of care for some patients in return for a monthly payment, so it does better when those patients stay healthy and out of the hospital (UnitedHealth Group 2025 annual report).",
    "vs": "Fee for service pays for each visit or procedure on its own claim, so more services bring more revenue.",
    "test": "Under capitation, the provider loses money when a patient needs more care than expected, because the monthly payment was fixed in advance.",
    "see": ["medical-loss-ratio", "risk-adjustment"], "from": ["industry-2026-12-23:value-based-care"] },
  { "id": "risk-adjustment", "term": "risk adjustment (HCC)", "topic": "industry", "topics": ["industry"],
    "roles": ["data-ai", "analyst", "bi-ae", "devops"],
    "imp": { "data-ai": "more", "analyst": "more", "bi-ae": "less", "devops": "less" },
    "match": ["risk adjustment", "HCC", "Hierarchical Condition Category", "Hierarchical Condition Categories", "CMS-HCC"],
    "short": "Raising or lowering a health plan's payment for each member by how sick the member is. In Medicare Advantage, CMS builds a risk score from diagnosis codes grouped into Hierarchical Condition Categories (HCCs).",
    "ex": "For 2027, CMS stopped counting diagnoses found only in chart reviews not linked to a visit, except for members who switch insurers. That lowered the average payment change by 1.53 points (CMS, April 2026).",
    "vs": "The risk score is the member's number; HCCs are the groups of diagnosis codes that build it. Payments for 2026 use the 2024 CMS-HCC model, called V28.",
    "test": "Why is every diagnosis code money for a Medicare Advantage plan? It raises the risk score and so the payment. Unsupported codes were the core of a DOJ case against UnitedHealth that a judge dismissed in December 2026.",
    "see": ["medical-loss-ratio", "value-based-care"], "from": ["industry-2026-12-23:risk-adjustment"] },
  { "id": "x12-transactions", "term": "X12 transactions", "topic": "industry", "topics": ["industry", "health-claims", "health", "hrdata"], "local": true,
    "roles": ["support", "data-ai", "analyst", "bi-ae", "devops", "solutions"],
    "imp": { "support": "more", "data-ai": "more", "analyst": "more", "bi-ae": "less", "devops": "less", "solutions": "less" },
    "match": ["X12", "X12 EDI", "X12 270", "X12 271", "X12 278", "X12 837", "X12 835"],
    "short": "The fixed-format text files that HIPAA requires for the business side of health care: 270 and 271 check coverage, 278 asks for prior authorization, 837 is the claim, and 835 explains the payment.",
    "ex": "Before a visit, the clinic's system sends a 270 and gets back a 271 that says whether the patient's plan is active on that date.",
    "vs": "FHIR is a web API standard, mostly for clinical and patient data. X12 is the older file standard for coverage, approvals, claims and payments; other industries, such as freight, use other X12 files. The two meet in prior authorization, where CMS lets plans offer a FHIR API instead of the 278.",
    "test": "A claim is denied for a service that needed approval: check whether a 278 or a FHIR prior authorization request was ever sent.",
    "see": ["fhir", "prior-authorization", "ehr"], "from": ["industry-2026-12-23:x12-transactions"] },
  { "id": "prior-authorization", "term": "prior authorization", "topic": "industry", "topics": ["industry"],
    "roles": ["support", "data-ai", "analyst", "bi-ae", "solutions"],
    "imp": { "support": "more", "data-ai": "more", "analyst": "less", "bi-ae": "less", "solutions": "less" },
    "match": ["prior authorization", "prior auth"],
    "short": "A health plan's approval that some services need before they are given.",
    "ex": "Medicare Advantage plans received nearly 53 million prior authorization requests in 2024 and denied 7.7% of them; 80.7% of the denials that were appealed were overturned (KFF, January 2026).",
    "vs": "A claim denial comes after the care. Prior authorization comes before it, so a missing approval is one reason a claim can be denied later.",
    "test": "What changes on January 1, 2027? Medicare Advantage, Medicaid, CHIP and federal marketplace plans must run a FHIR Prior Authorization API (CMS rule CMS-0057-F). Since January 1, 2026, the same plans, except marketplace plans, must answer within 72 hours for urgent requests and 7 days for standard ones.",
    "see": ["x12-transactions", "fhir"], "from": ["industry-2026-12-23:prior-authorization"] },
  { "id": "cpt-code", "term": "CPT code", "full": "Current Procedural Terminology", "topic": "industry", "topics": ["industry"], "local": true,
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "analyst": "less", "bi-ae": "less", "data-ai": "less", "support": "less", "solutions": "skip", "devops": "skip", "pm": "skip", "dc-capacity": "skip", "dc-tech": "skip" },
    "match": ["CPT", "CPT code", "CPT codes"],
    "short": "The American Medical Association's codes for the services a clinician performs, such as an office visit or a procedure, used on claims and in billing data.",
    "ex": "A claim line pairs a CPT code for what was done with an ICD-10-CM code for why it was done.",
    "vs": "ICD-10-CM codes give the diagnosis; CPT codes give the service. In shipping, CPT is also an Incoterm, Carriage Paid To.",
    "test": "Know which code answers which question. Nobody expects you to know codes by heart.",
    "see": ["x12-transactions", "incoterms"], "from": ["industry-2026-12-23:cpt-code"] },
  {
    "id": "hedis",
    "term": "HEDIS",
    "full": "Healthcare Effectiveness Data and Information Set",
    "topic": "industry",
    "match": [
      "HEDIS",
      "Healthcare Effectiveness Data and Information Set"
    ],
    "short": "A set of standard measures from the National Committee for Quality Assurance (NCQA) that shows how well US health plans deliver care, so people can compare plans.",
    "more": "Most measures are a percentage: of the members who should get a test or a treatment, how many got it or reached the goal. The data come from claims, medical records, member surveys and, more and more, electronic clinical systems. Medicare Advantage plans (private Medicare plans) must report HEDIS. In the 2027 Star Ratings, Medicare's quality grades for these plans, 16 of the 43 measures use HEDIS data.",
    "ex": "A plan has 2,000 members with high blood pressure, and 1,660 of them keep it below 140/90, so its rate is 83%. In the 2027 Star Ratings that is 3 stars for this measure, and 84% is 4 stars. Medicare rounds to a whole percent, so 10 more members (83.5%) are enough.",
    "vs": "Star Ratings are Medicare's grade for private plans, and HEDIS is one source of the data behind that grade. HEDIS also covers commercial, Medicaid and marketplace plans.",
    "test": "When a claim or a record is missing, the care doesn't count, so the rate usually looks lower than the care really was.",
    "see": [
      "star-ratings",
      "value-based-care",
      "risk-adjustment"
    ],
    "topics": [
      "industry"
    ],
    "roles": [
      "analyst",
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "missing-concepts-2026-12-24:hedis"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less",
      "data-ai": "less"
    }
  },
  {
    "id": "star-ratings",
    "term": "Star Ratings",
    "full": "Medicare Advantage and Part D Star Ratings",
    "topic": "industry",
    "match": [
      "Star Ratings",
      "Medicare Star Ratings"
    ],
    "short": "The yearly quality grade, from 1 to 5 stars in half steps, that Medicare gives to private health plans (Medicare Advantage) and drug plans (Part D).",
    "more": "At 4 stars or more, a Medicare Advantage plan gets a bonus: its benchmark, the most that Medicare pays it for the basic benefits, usually rises by 5 percentage points. When a plan asks for less than its benchmark, the stars set the share of the difference that it gets for extra benefits or lower premiums: 50%, 65% or 70%. Members see the stars when they compare plans, and they may switch to a 5-star plan in their area once between December 8 and November 30 of the next year. The 2027 ratings came out in October 2026, use mostly data from 2025 and count for the 2028 bonus.",
    "ex": "In a county where the benchmark is $1,000 a month per member, or 100% of what traditional Medicare spends, a plan asks for $900. At 3.5 stars it gets 65% of the $100 difference, or $65. At 4 stars its benchmark is 105%, or $1,050, so it gets 65% of $150, or $97.50.",
    "vs": "HEDIS (Healthcare Effectiveness Data and Information Set) is a set of measures, while Star Ratings are Medicare's grade, built from HEDIS and other data. The other data are, for example, member surveys, complaints and drug records. Marketplace plans have separate star ratings of their own.",
    "test": "A result of 3.75 rounds up to 4 stars and brings the bonus, while 3.74 rounds down to 3.5 and brings none.",
    "see": [
      "hedis",
      "risk-adjustment",
      "medical-loss-ratio"
    ],
    "topics": [
      "industry"
    ],
    "cased": true,
    "roles": [
      "analyst",
      "bi-ae",
      "data-ai"
    ],
    "from": [
      "missing-concepts-2026-12-24:star-ratings"
    ],
    "imp": {
      "analyst": "more",
      "bi-ae": "less",
      "data-ai": "less"
    }
  }
]);
