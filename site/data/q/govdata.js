// Quiz questions, primary topic Public sector data. Original practice questions written from the source in s.
// Fields: id, t (primary topic), topics, roles, q, x (exhibit), o (options), a (right option indexes), e (explanation),
// w (why each option is wrong, empty for right ones), s (source), from (old track:id of every source question).
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "gv-01",
    "t": "govdata",
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "q": "How does Fairfax County decide who gets an interview for a posted job?",
    "o": [
      "The first 15 applicants are interviewed",
      "Every qualified applicant is interviewed",
      "A computer scores resumes and invites the top 3",
      "Applications are screened against the minimum and then preferred qualifications, and about 10 to 15 of the closest matches go on a Referred List"
    ],
    "a": [
      3
    ],
    "e": "The county screens the application against the mandatory minimum qualifications, then the preferred ones. The top 10 to 15 go on the Referred List, and at least half plus one of them are interviewed, usually by a panel of three or more people.",
    "w": [
      "Order of arrival does not matter. The closest match to the qualifications does.",
      "Qualified applicants may still not be referred.",
      "The county says human reviewers assess the application, and it evaluates the application, not a resume.",
      ""
    ],
    "s": "https://www.fairfaxcounty.gov/hr/hiring-process-overview",
    "from": [
      "analyst-prep:gv-01"
    ]
  },
  {
    "id": "gv-02",
    "t": "govdata",
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "q": "You attach a strong resume to a Fairfax County application but leave the work history fields short. What is the risk?",
    "o": [
      "The county evaluates the application itself, so thin fields can keep you off the Referred List",
      "None; the resume is read first",
      "The resume replaces the supplemental questions",
      "Resumes are not allowed"
    ],
    "a": [
      0
    ],
    "e": "The county says the completed application is what reviewers evaluate and that you must fill out every field to compete. Supplemental question answers are compared with the work and education history in the application to check they are truthful.",
    "w": [
      "",
      "The county evaluates the application, not the resume.",
      "Every supplemental question must still be answered.",
      "Attaching one is allowed. It just does not replace the application fields."
    ],
    "s": "https://www.fairfaxcounty.gov/hr/job-application-guidelines-and-tips",
    "from": [
      "analyst-prep:gv-02"
    ]
  },
  {
    "id": "gv-03",
    "t": "govdata",
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "q": "You build a dashboard of client counts by ZIP code for a human services program. Several ZIP codes have 2 or 3 clients. What should you do before publishing?",
    "o": [
      "Publish as is; counts are not personal data",
      "Suppress or combine small cells so individuals cannot be identified, and follow the program's privacy rules",
      "Round every count to the nearest 1,000",
      "Add client names so the data is complete"
    ],
    "a": [
      1
    ],
    "e": "Small counts in a small area can identify people, especially when joined with other public data. HIPAA's Privacy Rule lets covered entities use de-identified data, and its Safe Harbor method limits geography to the first 3 digits of a ZIP code, and only where that area holds more than 20,000 people. Programs not covered by HIPAA usually have their own confidentiality rules.",
    "w": [
      "Counts tied to small areas can identify individuals.",
      "",
      "Rounding to 1,000 destroys the useful information.",
      "Names are direct identifiers and must never appear."
    ],
    "s": "https://www.hhs.gov/hipaa/for-professionals/special-topics/de-identification/index.html",
    "from": [
      "analyst-prep:gv-03"
    ]
  },
  {
    "id": "gv-04",
    "t": "govdata",
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "q": "An American Community Survey table gives a county estimate of 12,400 with a margin of error of plus or minus 900. What does the margin mean?",
    "o": [
      "The true value is certainly between 11,500 and 13,300",
      "It is a 95% interval",
      "The Census Bureau publishes ACS margins of error at the 90% confidence level, so 11,500 to 13,300 is a 90% confidence interval",
      "It is the count of people who did not respond"
    ],
    "a": [
      2
    ],
    "e": "ACS estimates come from a sample, and the Census Bureau publishes their margins of error at the 90% confidence level. To compare two estimates, check whether their difference is larger than its own margin of error, not just whether the intervals overlap.",
    "w": [
      "A sample estimate is never certain.",
      "ACS margins use 90%, not 95%.",
      "",
      "Nonresponse is a different issue from sampling error."
    ],
    "s": "https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf",
    "from": [
      "analyst-prep:gv-04"
    ]
  }
]);
