// Requirements, delivery, and balance sheet risk, for the Navy Federal product and system analyst roles.
// Original practice questions written from the Scrum Guide and NCUA pages.
(window.QUESTIONS = window.QUESTIONS || []).push(
{ id: "ba-01", t: "ba",
  q: "In Scrum, who is accountable for ordering the Product Backlog?",
  o: ["The Scrum Master","The business analyst","The Developers, by vote","The Product Owner"],
  a: [3],
  e: "The Scrum Guide makes the Product Owner accountable for effective Product Backlog management, including ordering its items. A product analyst often writes and refines backlog items, but the Product Owner decides the order.",
  w: ["The Scrum Master is accountable for the team's effectiveness and for Scrum being understood, not for backlog order.","Scrum names three accountabilities, and business analyst is not one of them.","Developers size and plan work, but they do not own the order.",""],
  s: "https://scrumguides.org/scrum-guide.html" },

{ id: "ba-02", t: "ba",
  q: "What is the maximum length of a Sprint in the Scrum Guide?",
  o: ["One month","Two weeks","One quarter","There is no maximum"],
  a: [0],
  e: "The Scrum Guide says Sprints are fixed-length events of one month or less. Many teams choose two weeks, but that is a team choice, not the rule.",
  w: ["","Two weeks is common practice, not the limit.","A quarter is longer than the one-month limit.","The guide sets one month or less."],
  s: "https://scrumguides.org/scrum-guide.html" },

{ id: "ba-03", t: "ba",
  q: "A story passed testing but the release checklist says user documentation is required, and none exists. In Scrum terms, is the story done?",
  o: ["Yes, because it passed testing","No. An item is Done only when it meets the Definition of Done, which here includes documentation","Yes, if the Product Owner likes it","Only after the next Sprint Review"],
  a: [1],
  e: "The Scrum Guide says a Product Backlog item is part of an Increment only when it meets the Definition of Done. If the Definition of Done includes documentation, the item is not done, and it goes back to the Product Backlog if the Sprint ends first.",
  w: ["Passing tests meets only part of the Definition of Done.","","Done is a shared standard, not one person's opinion.","The Sprint Review inspects work that is already done."],
  s: "https://scrumguides.org/scrum-guide.html" },

{ id: "ba-04", t: "ba",
  q: "NCUA's interest rate risk rule requires a written policy and an effective interest rate risk program from which federally insured credit unions?",
  o: ["All of them","Only those with over $10 billion in assets","Those with assets greater than $50 million","Only state-chartered ones"],
  a: [2],
  e: "NCUA states that the rule requires all federally insured credit unions with assets greater than $50 million to keep a written interest rate risk policy and an effective program as part of asset liability management. Navy Federal, far above that size, runs asset liability models in a vendor system such as QRM.",
  w: ["The rule has a $50 million threshold.","$10 billion is a threshold in other rules, such as Regulation II for debit interchange.","","The rule covers federally insured credit unions, federal or state chartered."],
  s: "https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0" },

{ id: "ba-05", t: "ba",
  q: "Under NCUA's revised NEV Supervisory Test, a credit union has a post-shock NEV ratio of 5% and NEV sensitivity of 50%. What is its risk classification?",
  o: ["Low","Extreme","High","Moderate"],
  a: [3],
  e: "After Supervisory Letter 22-01: low is post-shock NEV above 7% with sensitivity below 40%; moderate is post-shock NEV 4% to 7% with sensitivity 40% to 65%; high is post-shock NEV below 4% or sensitivity above 65%. The extreme class was removed.",
  w: ["Low needs post-shock NEV above 7% and sensitivity below 40%.","NCUA removed the extreme classification in 2022.","High needs NEV below 4% or sensitivity above 65%.",""],
  s: "https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0" },

{ id: "ba-06", t: "ba",
  q: "NCUA added an \"S\" to its CAMELS rating system in 2022. What does it stand for?",
  o: ["Sensitivity to market risk","Strategy","Security","Solvency"],
  a: [0],
  e: "The S component, Sensitivity to Market Risk, took effect for exams and contacts starting on or after April 1, 2022. For a credit union, market risk is mostly interest rate risk, which is what asset liability models such as QRM measure.",
  w: ["","Strategy is not a CAMELS component.","Security is not a CAMELS component.","Capital adequacy, the C, covers solvency."],
  s: "https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0" }
);
