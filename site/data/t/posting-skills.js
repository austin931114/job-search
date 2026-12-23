// Term cards for skills that the saved job postings name: healthcare data (topic health), Go (topic livecoding),
// and Google Sheets (topic excel) and Apps Script (topic scripts), added 2026-12-23 with the Sheets and Workspace topics
// in "Tools in the posting that you have not used". Those three are Less important for every role: they matter when the
// posting names Google Sheets, Apps Script or Workspace admin.
// Written 2026-12-23 with the sections in data/guide/posting-skills.js; research/48-job-posting-skill-coverage-2026-12-23.md says why.
// Fields: id, term, full, topic, topics, roles, match (aliases), short, more, ex, vs, test, see, from, imp.
// The health cards are Less important for every role: they matter most at a healthcare employer (24 of the 170 saved postings
// name healthcare, HIPAA by name only 5), and the study sheets list the subject for those jobs.
window.GLOSSARY = (window.GLOSSARY || []).concat([
  {
    "topic": "health",
    "topics": [
      "health"
    ],
    "roles": [
      "support",
      "solutions",
      "analyst",
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "support": "less",
      "solutions": "less",
      "analyst": "less",
      "data-ai": "less",
      "bi-ae": "less"
    },
    "id": "hipaa",
    "term": "HIPAA",
    "full": "Health Insurance Portability and Accountability Act",
    "match": [
      "HIPAA"
    ],
    "short": "The US federal law whose Privacy, Security and Breach Notification Rules protect health information held by health plans, clearinghouses and providers that bill electronically, and by their business associates.",
    "more": "A vendor that creates, receives, keeps or sends PHI for one of those groups is a business associate, and needs a signed agreement before it touches the data.",
    "ex": "A company that hosts a clinic's patient records, and its support engineers, work under HIPAA.",
    "vs": "GDPR covers any personal data held by organizations in the EU, or by others that serve or track people there. HIPAA protects health information held by the groups it names.",
    "test": "Say who HIPAA applies to before you say what it requires.",
    "see": [
      "phi",
      "business-associate-agreement"
    ],
    "from": [
      "jd-skills-2026-12-23:hipaa"
    ]
  },
  {
    "topic": "health",
    "topics": [
      "health"
    ],
    "roles": [
      "support",
      "solutions",
      "analyst",
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "support": "less",
      "solutions": "less",
      "analyst": "less",
      "data-ai": "less",
      "bi-ae": "less"
    },
    "id": "phi",
    "term": "PHI",
    "full": "protected health information",
    "match": [
      "PHI",
      "protected health information"
    ],
    "short": "Health, care or payment information, in any form, that identifies a person or gives a reasonable basis to believe it could.",
    "more": "Use, share or request only the minimum the purpose needs, and keep it out of logs, tickets, screenshots and outside tools that have no agreement.",
    "ex": "A patient's name together with a visit date and a diagnosis.",
    "vs": "PII is any data that identifies a person. PHI is identifiable health information held under HIPAA.",
    "test": "A customer pastes a patient record into a ticket: say what you do first.",
    "see": [
      "hipaa"
    ],
    "from": [
      "jd-skills-2026-12-23:phi"
    ]
  },
  {
    "topic": "health",
    "topics": [
      "health"
    ],
    "roles": [
      "support",
      "solutions",
      "analyst",
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "support": "less",
      "solutions": "less",
      "analyst": "less",
      "data-ai": "less",
      "bi-ae": "less"
    },
    "id": "fhir",
    "term": "FHIR",
    "full": "Fast Healthcare Interoperability Resources",
    "match": [
      "FHIR"
    ],
    "short": "The HL7 standard that serves health data as resources, such as Patient or Observation, over a REST API.",
    "more": "A search returns a Bundle of resources. The metadata call returns the CapabilityStatement, which says what the server supports. Errors come back as HTTP status codes, usually with an OperationOutcome resource that gives the details.",
    "ex": "GET [base]/Patient?family=Smith returns a Bundle of the matching Patient resources.",
    "vs": "HL7 v2 is the older message format that systems inside a hospital still send each other.",
    "test": "Name the call that tells you what a FHIR server supports.",
    "see": [
      "hl7-v2",
      "ehr"
    ],
    "from": [
      "jd-skills-2026-12-23:fhir"
    ]
  },
  {
    "topic": "health",
    "topics": [
      "health"
    ],
    "roles": [
      "support",
      "solutions",
      "analyst",
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "support": "less",
      "solutions": "less",
      "analyst": "less",
      "data-ai": "less",
      "bi-ae": "less"
    },
    "id": "hl7-v2",
    "term": "HL7 v2",
    "full": "Health Level Seven, version 2",
    "match": [
      "HL7 v2",
      "HL7v2"
    ],
    "short": "The older standard for messages between hospital systems, such as an admission or a lab result, sent as text split into segments and fields.",
    "more": "Most hospital interfaces still run on it. The newer FHIR standard works mainly through REST APIs instead.",
    "ex": "The lab system sends a result message to the EHR when a test is done.",
    "vs": "FHIR serves data on request over an API. HL7 v2 pushes a message when something happens.",
    "test": "Say what you check when a message arrives but the record is not updated: which segment or field the receiving system rejected.",
    "see": [
      "fhir",
      "ehr"
    ],
    "from": [
      "jd-skills-2026-12-23:hl7-v2"
    ]
  },
  {
    "topic": "health",
    "topics": [
      "health"
    ],
    "roles": [
      "support",
      "solutions",
      "analyst",
      "data-ai",
      "bi-ae"
    ],
    "imp": {
      "support": "less",
      "solutions": "less",
      "analyst": "less",
      "data-ai": "less",
      "bi-ae": "less"
    },
    "id": "ehr",
    "term": "EHR",
    "full": "electronic health record",
    "match": [
      "EHR",
      "EHRs",
      "electronic health record",
      "electronic health records"
    ],
    "short": "The system where a provider keeps patient records, such as Epic or Oracle Health (formerly Cerner).",
    "more": "Other systems usually reach it through HL7 v2 messages, a FHIR API or a file export.",
    "ex": "A health software product reads appointments from the clinic's EHR over its FHIR API.",
    "vs": "Claims data comes from billing and shows what was billed and paid. EHR data shows what happened in care.",
    "test": "Say how data leaves an EHR for a report: a message feed, an API or an export.",
    "see": [
      "fhir",
      "hl7-v2"
    ],
    "from": [
      "jd-skills-2026-12-23:ehr"
    ]
  },
  {
    "id": "goroutine",
    "term": "goroutine",
    "topic": "livecoding",
    "topics": [
      "livecoding"
    ],
    "roles": [
      "data-ai",
      "devops"
    ],
    "imp": {
      "data-ai": "less",
      "devops": "less"
    },
    "match": [
      "goroutine",
      "goroutines"
    ],
    "short": "A function that Go runs concurrently with the rest of the program, so it makes progress alongside other work. You start one with the word go, and it is much lighter than an operating system thread.",
    "more": "Goroutines pass data to each other over channels. Go returns failures as values, which the caller checks with if err != nil.",
    "ex": "go fetch(url) runs fetch in a new goroutine and moves on at once.",
    "vs": "An operating system thread is heavier. The Go runtime runs many goroutines on a few threads.",
    "test": "Say how main waits for its goroutines to finish: a WaitGroup, or a channel. When main returns, the program ends without waiting for them.",
    "from": [
      "jd-skills-2026-12-23:goroutine"
    ]
  },
  {
    "id": "importrange",
    "term": "IMPORTRANGE",
    "topic": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "bi-ae",
      "pm"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less",
      "pm": "less"
    },
    "match": [
      "IMPORTRANGE"
    ],
    "short": "A Google Sheets function that pulls a range from another spreadsheet and stays linked to it.",
    "more": "The first time, the cell shows #REF! and \"You need to connect these sheets\" until someone clicks Allow access. After that, any editor of your sheet can import from the source, until the person who allowed it is removed from the source file. Each call brings back at most 10 MB, and the data is checked for updates every hour while the file is open.",
    "ex": "`=IMPORTRANGE(\"https://docs.google.com/spreadsheets/d/abc123\", \"Orders!A1:F500\")` pulls the Orders tab of another file into a report.",
    "vs": "A pasted copy goes stale. IMPORTRANGE stays linked, so a change in the source shows up in your sheet.",
    "test": "Say what the #REF! on first use means, and that someone who can't open the source file must ask its owner for access first.",
    "see": [
      "arrayformula"
    ],
    "from": [
      "jd-skills-2026-12-23:importrange"
    ]
  },
  {
    "id": "arrayformula",
    "term": "ARRAYFORMULA",
    "topic": "excel",
    "topics": [
      "excel"
    ],
    "roles": [
      "analyst",
      "bi-ae",
      "pm"
    ],
    "imp": {
      "analyst": "less",
      "bi-ae": "less",
      "pm": "less"
    },
    "match": [
      "ARRAYFORMULA"
    ],
    "short": "A Google Sheets function that runs one formula over a whole range, so one cell at the top fills the column.",
    "more": "Pressing Ctrl+Shift+Enter while you edit a formula adds it. The results need empty cells to fill; if something is in the way, the cell shows #REF!.",
    "ex": "`=ARRAYFORMULA(B2:B100*C2:C100)` in D2 fills D2:D100 with price times quantity.",
    "vs": "Excel 365 spills a formula such as `=B2:B100*C2:C100` into the cells below by itself. Older Excel needed Ctrl+Shift+Enter for an array formula.",
    "test": "Say why the formula shows #REF!: a value sits in a cell the result needs.",
    "see": [
      "importrange"
    ],
    "from": [
      "jd-skills-2026-12-23:arrayformula"
    ]
  },
  {
    "id": "apps-script",
    "term": "Apps Script",
    "full": "Google Apps Script",
    "topic": "scripts",
    "topics": [
      "scripts"
    ],
    "roles": [
      "support",
      "solutions",
      "analyst"
    ],
    "imp": {
      "support": "less",
      "solutions": "less",
      "analyst": "less"
    },
    "match": [
      "Apps Script",
      "Google Apps Script"
    ],
    "short": "Google's JavaScript platform for automating Sheets, Gmail, Drive and the other Workspace apps. Scripts run on Google's servers.",
    "more": "A simple trigger such as onEdit runs by itself, but it can't use services that need permission and stops after 30 seconds. An installable trigger, such as a time-driven one, runs as the person who created it. One run stops after 6 minutes, and daily quotas cap the time triggers can run and the number of URL Fetch calls.",
    "ex": "A time-driven trigger runs a function each morning that calls an API with `UrlFetchApp.fetch()` and writes the rows to a tab.",
    "vs": "Excel's VBA macros run inside desktop Excel. Apps Script runs in Google's cloud, so a time-driven trigger runs with the file closed.",
    "test": "Say what happens at the 6-minute limit: the run stops with an error, so work in batches and save where you stopped.",
    "see": [
      "cron"
    ],
    "from": [
      "jd-skills-2026-12-23:apps-script"
    ]
  }
]);
