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
    ],
    "imp": {
      "analyst": "more"
    }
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
    ],
    "imp": {
      "analyst": "less"
    }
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
    "s": "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514",
    "from": [
      "analyst-prep:gv-03"
    ],
    "imp": {
      "analyst": "less"
    }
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
    "e": "ACS estimates come from a sample, and the Census Bureau publishes their margins of error at the 90% confidence level. To compare two estimates, check whether their difference is larger than its own margin of error, not just whether the intervals overlap. The instructions cited here are the 2025 edition; the Census Bureau publishes one for each data year.",
    "w": [
      "A sample estimate is never certain.",
      "ACS margins use 90%, not 95%.",
      "",
      "Nonresponse is a different issue from sampling error."
    ],
    "s": "https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf",
    "from": [
      "analyst-prep:gv-04"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-gv-01",
    "t": "govdata",
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "q": "District A had 120 emergency calls last year and has 40,000 residents. District B had 90 calls and has 15,000 residents. A board member says A has the bigger problem. What do you say?",
    "o": [
      "A has the bigger problem, because it had more calls",
      "Per 1,000 residents, B's rate is 6 and A's is 3, so B's rate is twice A's even though A had more calls",
      "A's rate is 3 per 100 residents and B's is 6 per 100",
      "The two districts are about the same"
    ],
    "a": [
      1
    ],
    "e": "A rate puts a count next to the size of the group it comes from. CDC's epidemiology course defines a rate as a measure of how often an event occurs in a defined population over a specified period. A: 120 / 40,000 = 3 per 1,000 residents a year. B: 90 / 15,000 = 6 per 1,000. Always state the denominator and the period. Then ask whether residents are the right denominator: a district with many commuters gets calls from people who do not live there.",
    "w": [
      "A count alone ignores how many people could have made the calls.",
      "",
      "Check the scale: 120 / 40,000 = 0.003, which is 3 per 1,000, not 3 per 100.",
      "B's rate is double A's. Counts that look close can hide very different rates."
    ],
    "s": "https://archive.cdc.gov/www_cdc_gov/csels/dsepd/ss1978/lesson3/section1.html",
    "from": [
      "analyst-interview:ana-gv-01"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-gv-02",
    "t": "govdata",
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "q": "A table shows clients by ZIP code, with a total in each row and column. You hide one cell of 3 because it is below your program's threshold of 5. Why is hiding only that cell not enough?",
    "o": [
      "It is enough: a hidden cell cannot be recovered",
      "Anyone can subtract the other cells from the total to get the hidden 3, so hide at least one more cell in that row and in that column, or combine small groups",
      "Because 3 is above the threshold",
      "Because every total must also be hidden"
    ],
    "a": [
      1
    ],
    "e": "The Federal Committee on Statistical Methodology's report on disclosure limitation says that in a row or column with a suppressed cell, at least one more cell must be suppressed, or the hidden value could be calculated exactly by subtraction from the total. The extra hidden cells are called complementary suppressions. Often it is simpler to combine small groups before you publish, such as ZIP codes into a larger area.",
    "w": [
      "With the total shown, the hidden cell is the total minus the other cells.",
      "",
      "3 is below 5. That is why it was hidden in the first place.",
      "Hiding every total makes the table far less useful. Complementary suppression or combining groups protects the cell and keeps the totals."
    ],
    "s": "https://apps.bea.gov/icsp/fcsm/assets/docs/SPWP22_rev.pdf",
    "from": [
      "analyst-interview:ana-gv-02"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-gv-03",
    "t": "govdata",
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Under HIPAA's Safe Harbor method of de-identification, how should a data file show a client who is 93 years old?",
    "o": [
      "As 93, because an age is not an identifier",
      "In a single category of 90 or older",
      "As the year of birth instead of the age",
      "Remove the client from the file"
    ],
    "a": [
      1
    ],
    "e": "Safe Harbor lists 18 kinds of identifiers to remove. One of them is every element of a date except the year, and all ages over 89, which may be grouped into a single category of age 90 or older. Very high ages are rare, so an exact age of 93 in a small area can point to one person.",
    "w": [
      "Safe Harbor removes all ages over 89.",
      "",
      "A year of birth that shows an age over 89 must go too.",
      "Not needed. The rule lets you keep the person and group the age as 90 or older."
    ],
    "s": "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-E/section-164.514",
    "from": [
      "analyst-interview:ana-gv-03"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-gv-04",
    "t": "govdata",
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "q": "American Community Survey poverty rates: County A is 9.0% with a margin of error of 1.2 points, and County B is 10.5% with a margin of error of 1.6 points. Is the difference statistically significant at the 90% level?",
    "o": [
      "Not significant: the margin of error of the difference is the square root of 1.2 squared plus 1.6 squared, 2.0 points, which is larger than the 1.5 point gap",
      "Not significant, because the two intervals overlap",
      "Significant, because 10.5% is higher than 9.0%",
      "Significant, because both margins are smaller than 2 points"
    ],
    "a": [
      0
    ],
    "e": "The Census Bureau's testing instructions: divide each 90% margin of error by 1.645 to get a standard error, combine the two as the square root of the sum of their squares, and call the difference significant at 90% if Z, the difference divided by that standard error, is above 1.645 or below -1.645. Working with margins gives the same answer: the gap of 1.5 points is smaller than the margin of the difference, 2.0. Here Z = 1.5 / (2.0 / 1.645) = 1.23.",
    "w": [
      "",
      "The answer happens to match here, but the Census Bureau says overlapping intervals are not a valid test. Two intervals can overlap while the difference is still significant.",
      "Every survey estimate has sampling error, so you need a test.",
      "The size of each margin alone does not test the gap between the estimates."
    ],
    "s": "https://www2.census.gov/programs-surveys/acs/tech_docs/statistical_testing/2025_Instructions_for_Stat_Testing_ACS.pdf",
    "from": [
      "analyst-interview:ana-gv-04"
    ],
    "imp": {
      "analyst": "less"
    }
  },
  {
    "id": "ana-gv-05",
    "t": "govdata",
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "q": "Fairfax County's hiring page describes its interviews. What should you prepare for?",
    "o": [
      "A single one-on-one conversation with the hiring manager",
      "A coding test on a vendor platform, the same for every job",
      "A panel of usually three or more people, and in some processes a job-related exercise, written test, oral exam or performance test",
      "No interview: offers follow the application score alone"
    ],
    "a": [
      2
    ],
    "e": "Fairfax County says interviews are usually conducted by a panel of three or more people, and that some processes include a job-related exercise, written test, oral exam, performance test or assessment center. References are checked before an offer, and a background check follows (page read 2026-12-23). For a data job, practice a short written exercise, such as turning a table into a memo, as well as spoken answers.",
    "w": [
      "The county says interviews are usually done by a panel of three or more.",
      "The page names exercises and tests chosen for some jobs, not one coding platform for all.",
      "",
      "At least half of the Referred List plus one must be interviewed."
    ],
    "s": "https://www.fairfaxcounty.gov/hr/hiring-process-overview",
    "from": [
      "analyst-interview:ana-gv-05"
    ],
    "imp": {
      "analyst": "more"
    }
  },
  {
    "id": "ana-gv-06",
    "t": "govdata",
    "topics": [
      "govdata"
    ],
    "roles": [
      "analyst"
    ],
    "q": "In a structured panel interview, every candidate hears the same questions in the same order, and the panel scores each answer on a common scale. What helps you most?",
    "o": [
      "Keep each answer short and wait for follow-up questions",
      "Refer back to an earlier answer instead of repeating an example",
      "Answer each question fully on its own, with a specific example: the situation, what you did, and the result",
      "Ask the panel to skip questions that do not fit your background"
    ],
    "a": [
      2
    ],
    "e": "OPM's structured interview training says all candidates are asked the same predetermined questions in the same order, a panel of trained interviewers takes notes, and all answers are rated on the same scale. It tells the people who write the questions to use the STAR model (Situation or Task, Action, Result), so an answer built that way gives the raters what their scale looks for.",
    "w": [
      "A common scale scores what you say to each question. A thin answer gets a low score, even if the panel liked you.",
      "Each answer is scored against its own question. Give the panel the evidence again.",
      "",
      "The questions are the same for everyone. Answer each one with the closest example you have."
    ],
    "s": "https://www.opm.gov/policy-data-oversight/assessment-and-selection/structured-interviews/structured-interviews.pdf",
    "from": [
      "analyst-interview:ana-gv-06"
    ],
    "imp": {
      "analyst": "more"
    }
  }
]);
