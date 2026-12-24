// Quiz questions, primary topic Hiring process. Original practice questions written from the source in s. None is an employer's test question.
// Fields: as in the other question files.
window.QUESTIONS = (window.QUESTIONS || []).concat([
  {
    "id": "hro-01",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "Five minutes into the first call, a staffing recruiter asks: \"What hourly rate do you need?\" You know the job title and the city, and nothing else. What is the best answer?",
    "o": [
      "\"I'm flexible on pay. What matters to me is the team and the project, so please put me forward.\"",
      "\"$72 an hour. That's my number, however the contract is set up and whatever benefits come with it.\"",
      "\"Is it W2 or corp-to-corp, and which benefits come with it? Then I can give you a range.\"",
      "\"I'd rather not talk about pay yet. Could we do that after the client has met me?\""
    ],
    "a": [2],
    "e": "The same number means different things. On W2 the agency is your employer: it pays its half of Social Security and Medicare, and unemployment tax, and may add benefits. On corp-to-corp your own company is paid, so both halves and the benefits are on you. Ask for the setup, give a range for it, and ask for the client's range.",
    "w": [
      "This leaves the number to the agency, and the rate that it submits is hard to raise later.",
      "$72 with medical on W2 is worth far more than $72 corp-to-corp, so one number for both can cost you money.",
      "",
      "The agency needs a rate before it can submit you, so this stops the call."
    ],
    "s": "https://www.irs.gov/businesses/small-businesses-self-employed/independent-contractor-self-employed-or-employee",
    "from": ["quiz-2026-12-24:hro-01"]
  },
  {
    "id": "hro-02",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "An agency offers you the same contract two ways: $65 an hour on W2, or $70 an hour corp-to-corp, paid to your own one-person LLC, taxed the default way. Before income tax, what does the extra $5 pay for?",
    "o": [
      "About the employer half of Social Security and Medicare, and nothing else.",
      "The employer taxes, plus typical health insurance and some paid time off.",
      "Nothing: an LLC saves you that much tax, so the $5 is extra money for you.",
      "The cost of the LLC and its insurance, because the tax is the same either way."
    ],
    "a": [0],
    "e": "By default, a one-person LLC is taxed like an independent contractor: you pay both halves, 12.4% for Social Security and 2.9% for Medicare, on most of your net earnings. The employer half on $65 is about $4.97. Health insurance, unpaid holidays and bookkeeping still come on top, so subtract them before you compare.",
    "w": [
      "",
      "The taxes alone use up the $5, and benefits cost far more than that.",
      "You still owe self-employment tax on what a one-person LLC earns, so the $5 is not extra.",
      "The tax is not the same: on W2 the agency pays half of it, and here you pay both halves."
    ],
    "s": "https://www.irs.gov/taxtopics/tc554",
    "from": ["quiz-2026-12-24:hro-02"]
  },
  {
    "id": "hro-03",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "A client in Virginia offers you a 1099 contract, as an independent contractor. It sets your hours, gives you its laptop, and a manager tells you how to do each task. What is the best step?",
    "o": [
      "Accept, because the contract says 1099, and the written contract decides what you are.",
      "Ask if the job can be W2, because this setup looks like employment.",
      "Accept, and ask for a higher rate, because the rate is all that differs from W2.",
      "Form an LLC first, because a client may control the work of a company."
    ],
    "a": [1],
    "e": "The IRS looks at the whole relationship: who controls how you work, who supplies the tools, and how you are paid. Here the client controls the work. Virginia's Code also presumes that a person paid for work is an employee, unless the business shows otherwise under the IRS rules (read in December 2026). So ask before you sign.",
    "w": [
      "The contract is only one factor, and the IRS looks above all at who controls the work.",
      "",
      "More money doesn't fix the wrong status, and you would still have no unemployment insurance.",
      "An LLC costs money to set up, and it doesn't change who controls the work."
    ],
    "s": "https://law.lis.virginia.gov/vacode/title40.1/chapter3/section40.1-28.7:7/",
    "from": ["quiz-2026-12-24:hro-03"]
  },
  {
    "id": "hro-04",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "A W2 contract pays $55 an hour, and the team often works 46 hours a week. The recruiter says: \"Above $27.63 an hour, computer jobs never get overtime pay.\" What is accurate under federal law?",
    "o": [
      "That's right: for computer jobs, the hourly rate alone decides it.",
      "That's wrong: everybody who is paid by the hour gets time and a half.",
      "That's half of it: the main duties must fit too, such as programming.",
      "That's right, as long as the job title has \"engineer\" or \"analyst\" in it."
    ],
    "a": [2],
    "e": "The federal exemption for computer workers with hourly pay needs both: at least $27.63 an hour, and a main duty such as systems analysis, design or programming. Job titles don't decide it, and repairing hardware doesn't count (Labor Department, August 2024). So ask how hours over 40 are paid, and get the answer in writing.",
    "w": [
      "The rate is only one of the tests, and the main duty has to fit as well.",
      "Programmers and systems analysts who are paid above that rate can be exempt, even on hourly pay.",
      "",
      "The Labor Department says that job titles don't decide this."
    ],
    "s": "https://www.dol.gov/agencies/whd/fact-sheets/17e-overtime-computer",
    "from": ["quiz-2026-12-24:hro-04"]
  },
  {
    "id": "hro-05",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "A W2 contract (you are the agency's employee) pays $50 an hour, with no benefits. A full year has 2,080 hours. Which salary, in a job with health insurance, paid leave and a 401(k) match, is worth about the same?",
    "o": [
      "About $112,000",
      "About $104,000",
      "About $96,000",
      "About $77,000"
    ],
    "a": [3],
    "e": "$50 times 2,080 is $104,000, but a salaried job adds benefits. In private industry, wages are 70.0% of what a worker costs, and benefits beyond the required taxes are 22.8% (BLS, September 2026). That adds about 33% to the pay, or 38% for professionals in business services. So divide by 1.33 to 1.38: $75,400 to $78,200.",
    "w": [
      "This goes the wrong way: without benefits, the hourly pay is worth less than it looks, not more.",
      "This is $50 times 2,080, which treats health insurance, paid leave and a 401(k) match as free.",
      "This only takes off four weeks without pay, and leaves out insurance and retirement.",
      ""
    ],
    "s": "https://www.bls.gov/news.release/ecec.nr0.htm",
    "from": ["quiz-2026-12-24:hro-05"]
  },
  {
    "id": "hro-06",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "A recruiter says: \"It's contract-to-hire, so you'll be permanent in six months. That's why the rate is $8 below our usual one.\" What is the best answer?",
    "o": [
      "\"That works for me. A permanent job in six months is worth a lower rate until then.\"",
      "\"I'd price the contract on its own. What do the written terms say about converting?\"",
      "\"Then please send me an email that promises that they will convert me in six months.\"",
      "\"Then I'd rather skip the contract, and ask the client to hire me directly today.\""
    ],
    "a": [1],
    "e": "Converting is a maybe, so a lower rate pays for something that nobody has promised. The client usually owes the agency a fee for hiring you early, which ends with time: at KORE1, an IT staffing firm, after 1,040 hours, about six months (terms of October 2026). So ask for the timing, the fee and the salary band in writing.",
    "w": [
      "You give up money now for something that the client has not promised.",
      "",
      "The agency can't promise this, because the client decides, and a falling fee gives it a reason to wait.",
      "The client usually owes the agency a fee for that, and going around the agency can cost you the job."
    ],
    "s": "https://www.kore1.com/contract-staffing-sla/",
    "from": ["quiz-2026-12-24:hro-06"]
  },
  {
    "id": "hro-07",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "An agency asks you to sign a right to represent (your permission to submit you) for \"any IT role at any client\", valid for a year. What do you reply?",
    "o": [
      "\"Fine. It isn't a job contract, so it can't stop me from working with others.\"",
      "\"I'll sign it for six months instead of a year, for any IT role that fits me.\"",
      "\"I don't sign these. Please submit me without one, and we'll see how it goes.\"",
      "\"I'll sign one for a named client and job, with the rate and an end date.\""
    ],
    "a": [3],
    "e": "A right to represent should cover one job at one client, at an agreed rate, for a set time. One recruiting firm calls 30 to 90 days usual, and warns that a broad one for 6 to 12 months can keep you from working with other agencies (November 2026).",
    "w": [
      "It can: a broad one gives this agency the right to represent you everywhere, for a whole year.",
      "Six months for every role still blocks your other agencies, because the scope is the problem.",
      "Many clients want one with each candidate, as Virginia's state IT program does, so a flat no ends the talk.",
      ""
    ],
    "s": "https://leonstaff.com/blogs/right-to-represent-agreement-scam-or-legit/",
    "from": ["quiz-2026-12-24:hro-07"]
  },
  {
    "id": "hro-08",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "On Monday, with your permission, agency A submitted you to a client for a job. On Wednesday, agency B calls about the same job, and offers $5 an hour more. What do you say to B?",
    "o": [
      "\"I'm already submitted for that one, so please don't. What else do you have?\"",
      "\"Yes, please submit me too. Then the client can choose the rate that it prefers.\"",
      "\"Yes, go ahead. I'll tell agency A today that I've changed my mind about them.\"",
      "\"Give me a day. I'll ask agency A to match your rate before I decide who sends me.\""
    ],
    "a": [0],
    "e": "The first agency already holds the submission. If a second one sends you too, the client's system can block it, and many clients drop a candidate rather than settle a dispute over the fee, says a recruiting firm (December 2026). So the extra $5 is not real. Keep a list of every submission.",
    "w": [
      "",
      "Two submissions for one job can get you dropped, not paid more.",
      "Agency A's submission is already in, so a switch now looks like a duplicate.",
      "That is already decided: you went in through agency A on Monday, at the rate you agreed."
    ],
    "s": "https://leonstaff.com/blogs/can-two-recruiters-submit-you-same-job/",
    "from": ["quiz-2026-12-24:hro-08"]
  },
  {
    "id": "hro-09",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "A real agency emails you about a real job: \"To submit you today, reply with your full Social Security number and a photo of your driver's license.\" What do you do?",
    "o": [
      "Send both, because the agency and the job are real, and the client's system needs them.",
      "Send the number by email, and the photo of the license in a separate text message.",
      "Send neither. Ask if the last four digits, entered in the agency's portal, will do.",
      "Refuse to give any personal detail at all until you have a signed offer from the client."
    ],
    "a": [2],
    "e": "To find people sent twice, a client's system usually needs only your birth day and month and the last four digits, says one recruiting firm. The full number and an ID copy come after you accept an offer. Kforce, a staffing firm, asks for personal data on a website only then, or in a secure portal for a background check.",
    "w": [
      "A submission doesn't need the full number or an ID photo, and email is not a safe place for them.",
      "Email and text are both the wrong place, and it is too early for either one.",
      "",
      "This goes too far: a submission does need your name, contact details, rate and start date."
    ],
    "s": "https://www.kforce.com/fraud-alert/",
    "from": ["quiz-2026-12-24:hro-09"]
  },
  {
    "id": "hro-10",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "After a chat on Telegram, a company gives you the job. It sends a check for $2,900: keep $500 for a desk, and send $2,400 to its laptop supplier. Your bank shows the money the next day. What do you do?",
    "o": [
      "Send the $2,400 now, because the bank has accepted the check and the money is there.",
      "Send nothing, tell your bank, and ask the company through its own website.",
      "Send the $2,400 by credit card, so that you can dispute it if something is wrong.",
      "Keep the money for now, and ask for a written contract before you send anything."
    ],
    "a": [1],
    "e": "This is a fake check scam. The FTC warns that such a check bounces, and that the bank then wants the full amount back from you, while the scammer keeps what you sent. No honest employer sends you a check and asks you to pass on part of it. Report it at ReportFraud.ftc.gov.",
    "w": [
      "Money that shows in your account doesn't prove that the check is good, because it can still bounce.",
      "",
      "The bank still takes back the $2,900, and you can't be sure to win a dispute over the card payment.",
      "A scammer can send a contract too, and the check still bounces."
    ],
    "s": "https://consumer.ftc.gov/articles/job-scams",
    "from": ["quiz-2026-12-24:hro-10"]
  },
  {
    "id": "hro-11",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "An application form asks: \"Are you legally authorized to work in the US?\", \"Will you need sponsorship, now or later?\" and \"What is your immigration status?\" Which question does the Justice Department advise employers to avoid?",
    "o": [
      "All three, because each of them can lead to a discrimination claim.",
      "The second, because it shows who holds a visa.",
      "None, because an employer may ask anything before an offer.",
      "The third, because it may lead to discrimination."
    ],
    "a": [3],
    "e": "The department says that employers may generally ask the first two. It advises them not to ask for citizenship or immigration status, except in the rare case that a law, regulation, executive order or government contract limits the job (fact sheet, April 2024). Documents come later, with Form I-9, after you accept an offer (USCIS, Handbook for Employers M-274, section 3.0).",
    "w": [
      "The first two are fine, and almost every application asks them.",
      "Employers may ask about sponsorship, and the question doesn't ask which status you have.",
      "Some questions are barred before an offer, such as those about a disability (EEOC, the federal agency on job discrimination).",
      ""
    ],
    "s": "https://www.justice.gov/crt/media/961626/dl",
    "from": ["quiz-2026-12-24:hro-11"]
  },
  {
    "id": "hro-12",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "A posting says: \"This team works with ITAR data, so we can hire US citizens only.\" ITAR is a set of US export control rules. What do these rules say?",
    "o": [
      "They let any \"US person\" see the data, and they say nothing about hiring.",
      "They limit such jobs to US citizens, so the posting only repeats the law.",
      "They ask for a security clearance, and only citizens can hold one.",
      "They let anybody with a work permit see the data, so the line is out of date."
    ],
    "a": [0],
    "e": "\"US person\" is wider than \"citizen\": it also covers nationals, green card holders, refugees and people granted asylum. The Justice Department says that the export rules contain no hiring requirements, so they don't justify \"citizens only\" (fact sheet, March 2024). A security clearance is another matter: it does require citizenship, with rare exceptions.",
    "w": [
      "",
      "The rules let a wider group than citizens see the data, and the Justice Department warns employers against this reading.",
      "Export control and clearances are two different things, and a job can need one without the other.",
      "The employer may need the government's approval first for somebody who is not a US person."
    ],
    "s": "https://www.justice.gov/crt/media/1287536/dl",
    "from": ["quiz-2026-12-24:hro-12"]
  },
  {
    "id": "hro-13",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "An agency recruiter says: \"The client wants US citizens only. There's no clearance and no government contract, it's just what they prefer.\" What is the general rule under federal law?",
    "o": [
      "A client may choose this freely, as long as the posting says so openly.",
      "The agency may pass it on, because only the client is responsible for it.",
      "A preference isn't enough: a law or a government contract must require it.",
      "No employer may do this, because each job is open to all who may work here."
    ],
    "a": [2],
    "e": "Federal law bars limiting a job to citizens, unless a law, regulation, executive order or government contract requires it. The Justice Department repeats this in its fact sheet of April 2024. In 2012 it told a staffing company that the client and the agency may both be liable. On the call, just ask what is behind it.",
    "w": [
      "Saying it openly doesn't help: \"Only U.S. Citizens\" is wording that the department names as a risk.",
      "An agency that goes along with the request can be liable too.",
      "",
      "Some employers must do it: a law or a government contract can require citizenship, as for a security clearance."
    ],
    "s": "https://www.justice.gov/sites/default/files/crt/legacy/2012/05/15/157.pdf",
    "from": ["quiz-2026-12-24:hro-13"]
  },
  {
    "id": "hro-14",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "You are in a first interview, and you want the job. The manager asks: \"Do you have any health problems that we should know about?\" What is the best answer?",
    "o": [
      "\"No, nothing at all. I'm in perfect health, and I haven't missed a day of work in years.\"",
      "\"I can do the work this role asks for. Is there a specific requirement you have in mind?\"",
      "\"That question is illegal before an offer, so I won't answer it. Do you have another one?\"",
      "\"I do have one condition, but it's under control, and it has never affected my work.\""
    ],
    "a": [1],
    "e": "Before an offer, federal law bars medical questions and questions about a disability. Most other personal questions, such as age or marriage, are not banned outright, but can be evidence of discrimination. Either way, answer the concern about the job, calmly and truthfully, and ask what the role needs.",
    "w": [
      "You give health details that nobody may ask for, and you promise more than you can know.",
      "",
      "The law is on your side, but a lecture ends the good part of the talk.",
      "You share a private fact that they may not ask for at this point."
    ],
    "s": "https://www.eeoc.gov/prohibited-employment-policiespractices",
    "from": ["quiz-2026-12-24:hro-14"]
  },
  {
    "id": "hro-15",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "The recruiter offers you $68,000 for a job with on-call weeks. The posted range was $65,000 to $82,000 (made-up numbers). Which answer gives you the best chance of more?",
    "o": [
      "\"Thank you! I accept. Could we look at the pay again after my first year?\"",
      "\"Thank you. I was hoping for more. What is the most that you can do?\"",
      "\"Thank you. I'd need $98,000 to move, because that's what the market pays now.\"",
      "\"Thank you. Given the range and the on-call work, is there room for $76,000?\""
    ],
    "a": [3],
    "e": "One number, with a reason, inside their own range. $76,000 is about 12% above the offer. In a survey of 1,000 hiring managers, the median raise they would accept was about 22%, and only 10% would accept 40% or more (Resume Genius, January 2026). Then ask for the new offer in writing.",
    "w": [
      "Once you have accepted, there is nothing left to negotiate, and a review is not a raise.",
      "Without a number and a reason, they can say \"this is our best offer\" and stop there.",
      "That is 44% above the offer and far above their posted range, and few managers accept such a jump.",
      ""
    ],
    "s": "https://resumegenius.com/blog/job-hunting/hiring-insights-report",
    "from": ["quiz-2026-12-24:hro-15"]
  },
  {
    "id": "hro-16",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "An offer in Virginia has a $10,000 sign-on bonus. The contract says: \"Repaid in full if employment ends for any reason within 12 months.\" Which change matters most?",
    "o": [
      "No repayment after a layoff, and less to repay the longer you stay.",
      "A larger bonus, to make up for the risk of paying it back.",
      "Repayment in 12 monthly parts, so that it never hurts at once.",
      "A bonus that is paid after 12 months, so that nothing is owed back."
    ],
    "a": [0],
    "e": "\"For any reason\" includes a layoff: in month 11 you would owe all $10,000. New York bans repayment when the employer cuts the job, in agreements made from December 19, 2026. No such rule was found in Virginia's Code, so the words of the contract decide. Ask before you sign.",
    "w": [
      "",
      "A larger bonus makes the debt larger too, if they let you go.",
      "You would still owe the full amount after a layoff, only more slowly.",
      "That takes away the point of a sign-on bonus, and a layoff in month 11 would leave you with nothing."
    ],
    "s": "https://dol.ny.gov/legal/taw",
    "from": ["quiz-2026-12-24:hro-16"]
  },
  {
    "id": "hro-17",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "Offer A: $90,000 base and a $10,000 sign-on bonus, and you pay $600 a month for family health coverage. Offer B: $94,000 base, no bonus, and you pay $250 a month. All else is equal. Which one leaves you more, before tax?",
    "o": [
      "A in year 1, and A in year 2",
      "B in year 1, and B in year 2",
      "B in year 1, then A in year 2",
      "A in year 1, then B in year 2"
    ],
    "a": [3],
    "e": "Year 1: A is $90,000 + $10,000 - $7,200 = $92,800, and B is $94,000 - $3,000 = $91,000. In year 2 the sign-on is gone: A is $82,800, and B is still $91,000. Ask for the premium of your plan: in KFF's 2026 survey, workers paid $7,471 a year on average toward family coverage.",
    "w": [
      "This counts the sign-on bonus twice, but it comes only once.",
      "This leaves out the sign-on bonus, which puts A ahead by $1,800 in year 1.",
      "It is the other way around, because the one-time money helps A in year 1 only.",
      ""
    ],
    "s": "https://www.kff.org/private-insurance/workers-now-pay-7471-on-average-annually-for-family-health-coverage-up-9-or-621-from-2025-benchmark-employer-health-benefits-survey-finds/",
    "from": ["quiz-2026-12-24:hro-17"]
  },
  {
    "id": "hro-18",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "A private startup's recruiter says: \"You get 10,000 options at a strike price of $2. Investors just paid $6 a share, so that's $40,000 for you.\" The shares can't be sold yet. How do you count it when you compare offers?",
    "o": [
      "At $40,000, because investors have just paid that price.",
      "At zero for now, because that price is for the investors' shares.",
      "At $60,000, because 10,000 shares at $6 are worth that.",
      "At $10,000 a year on top of base pay, because options vest over four years."
    ],
    "a": [1],
    "e": "The strike price is what you pay for each share. For an incentive option, the law wants it at or above the fair value on the grant date, so on day one the gain is about zero. The $6 is for investors' shares, which are paid back first in a sale. Write the $40,000 beside it as a hopeful case.",
    "w": [
      "Investors buy shares with more rights, and yours are worth less.",
      "",
      "You pay the $2 for each share first, and $6 is not the price of your shares.",
      "The split over four years is right, but it still uses the investors' price, and base pay is cash."
    ],
    "s": "https://www.law.cornell.edu/uscode/text/26/422",
    "from": ["quiz-2026-12-24:hro-18"]
  },
  {
    "id": "hro-19",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "You have 4,800 options to buy shares at $2.50. They vest (become yours to buy) over four years: 25% after one year, then evenly each month. You leave after 18 months, and have 90 days to buy. What does keeping the vested ones cost?",
    "o": [
      "Nothing: vested options are yours, and they stay yours.",
      "$3,000 within 90 days, plus any tax",
      "$4,500 within 90 days, plus any tax",
      "$12,000 within 90 days, plus any tax"
    ],
    "a": [2],
    "e": "After 12 months a quarter has vested: 1,200. The other 3,600 come over 36 months, 100 a month, so 600 more. That is 1,800 options at $2.50, or $4,500. If you miss the window, you lose them. Three months is also the legal limit for the special tax treatment of incentive options.",
    "w": [
      "Vested means that you may buy the shares, but you still have to pay for them in time.",
      "This counts only the first year, 1,200 options, but six more months have vested since.",
      "",
      "This pays for all 4,800 options, but only 1,800 have vested after 18 months."
    ],
    "s": "https://www.law.cornell.edu/uscode/text/26/422",
    "from": ["quiz-2026-12-24:hro-19"]
  },
  {
    "id": "hro-20",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["solutions", "support"],
    "imp": { "solutions": "more", "support": "less" },
    "q": "You interview as a solutions engineer. The recruiter says: \"The package is $170,000. Does that work for you?\" What do you ask first?",
    "o": [
      "\"Is that base, or base plus variable? And did the team reach its target last year?\"",
      "\"Is there room to go up to $180,000? That would make it an easy yes for me today.\"",
      "\"Is there company stock on top of that? And how many vacation days come with the job?\"",
      "\"Is that what the other solutions engineers on the team earn as well, or is it less?\""
    ],
    "a": [0],
    "e": "In these jobs, a package often means on-target earnings: a base, plus a variable part that you get in full only if the target is met. Common splits are 70/30, 75/25 and 80/20. PreSales Collective, a professional group, advises you to ask how the team did this year and in past years.",
    "w": [
      "",
      "You name a number before you know how much of the $170,000 is certain.",
      "Both are good questions for later, after you know what the $170,000 is made of.",
      "The recruiter may not want to answer this, and it doesn't tell you which part is certain."
    ],
    "s": "https://www.presalescollective.com/content/what-to-know-about-compensation-plans",
    "from": ["quiz-2026-12-24:hro-20"]
  },
  {
    "id": "hro-21",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["solutions", "support"],
    "imp": { "solutions": "more", "support": "less" },
    "q": "Company A gives you an offer that ends on the 14th. You'd rather work for company B, where your last round is on the 16th. What do you tell B's recruiter today?",
    "o": [
      "\"Nothing has changed, and I look forward to the 16th. I'll decide after the round.\"",
      "\"I have an offer, so I need your final decision by tomorrow, or I'll have to drop out.\"",
      "\"I have an offer that ends on the 14th. You're my first choice. Can we meet earlier?\"",
      "\"Another company offers me more. If you can beat it, I'll cancel my talks with them.\""
    ],
    "a": [2],
    "e": "The true date is what a recruiter can work with. Databricks, for example, asks people to contact the recruiter if they need a faster answer because of other offers. Say it the same day, say why you want B, and don't invent anything. If B can't move, ask A for a few more days.",
    "w": [
      "B can't help with a deadline that it doesn't know about, and by the 16th A's offer is gone.",
      "Tomorrow isn't your real deadline, and a threat can end the talks.",
      "",
      "This asks for a bidding war before B has decided that it wants you."
    ],
    "s": "https://www.databricks.com/company/careers/interview-prep",
    "from": ["quiz-2026-12-24:hro-21"]
  },
  {
    "id": "hro-22",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["solutions", "support"],
    "imp": { "solutions": "more", "support": "less" },
    "q": "You interview as a solutions engineer and name three references. Your former team lead, who is well known in the field, is not one of them. What do you prepare for?",
    "o": [
      "A call to you first, since the lead is not on your list",
      "A quiet call to the lead, even though you didn't name them",
      "Calls to your three only, since nobody else has your permission",
      "No calls at all until you have accepted the offer"
    ],
    "a": [1],
    "e": "In a survey of 103 pre-sales managers, published in 2023, about 67% asked people they knew about a candidate, and about 60% took formal references. You can't stop it, so tell the same true story in your resume, in the interview and to your references. Ask your references early, and send them the posting.",
    "w": [
      "Some managers do that, but many just ask people they know, and you may never hear about it.",
      "",
      "Nobody has to ask you first, and more managers in the survey asked people they knew than took formal references.",
      "References usually come before the offer, or together with it."
    ],
    "s": "https://www.brightdynamics.co.uk/wp-content/uploads/2023/05/Bright-Dynamics-global-PreSales-hiring-survey.pdf",
    "from": ["quiz-2026-12-24:hro-22"]
  },
  {
    "id": "hro-23",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "You have signed a written offer. It says: \"contingent on a background check\". The check has just started, and they'd like you to begin in two weeks. When do you resign from your current job?",
    "o": [
      "Today, so that you can keep the full notice period.",
      "On the last day before the new job, to be safe.",
      "After HR has talked to your references, in about a week.",
      "Once they confirm in writing that the check is clear."
    ],
    "a": [3],
    "e": "A contingent offer depends on conditions, and it can be withdrawn until they are met. A background report can be a reason to reject you. So wait for the all-clear in writing, and ask to move the start date if your notice period needs it. Keep your other talks alive until then.",
    "w": [
      "If the check goes wrong or only takes longer, you may have no job at all.",
      "That leaves your employer without notice, which can hurt your reference, and the check may still be open.",
      "The references are only one condition, and the background check can still end the offer.",
      ""
    ],
    "s": "https://consumer.ftc.gov/articles/employer-background-checks-and-your-rights",
    "from": ["quiz-2026-12-24:hro-23"]
  },
  {
    "id": "hro-24",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "The recruiter says: \"Good news, we've already ordered your background check from our screening company.\" You have seen no form about it. What is the best reply?",
    "o": [
      "\"Great. I applied for the job, so that covers it. When will you have the result?\"",
      "\"Great. Could you hold it until I've seen the notice and signed the consent form?\"",
      "\"Please cancel it. I don't agree to checks, because my past work speaks for itself.\"",
      "\"That's fine, as long as they look only at my jobs and leave out everything else.\""
    ],
    "a": [1],
    "e": "When an employer uses a screening company, federal law asks for two things before the check: a separate written notice, and your written permission. An application doesn't replace them. Ask for the form in a friendly way. You may refuse the check, but then the employer may stop the process (FTC, August 2025).",
    "w": [
      "Applying is not permission: the notice is a separate document, and you give your permission in writing.",
      "",
      "You may refuse, but then the employer may stop, and most offers depend on a check.",
      "Your written permission is still missing, whatever they look at."
    ],
    "s": "https://consumer.ftc.gov/articles/employer-background-checks-and-your-rights",
    "from": ["quiz-2026-12-24:hro-24"]
  },
  {
    "id": "hro-25",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "HR sends you a copy of your background report and a summary of your rights, and writes that it may not hire you because of the report. The end date of your last job is wrong. What do you do first?",
    "o": [
      "Dispute the date with the screening company, send proof, and tell HR today.",
      "Wait for the final letter, because until then there is nothing to dispute.",
      "Ask your old employer to correct its records, and tell HR when it is done.",
      "Write to HR that the date is wrong, and leave the screening company to them."
    ],
    "a": [0],
    "e": "This is the notice that has to come before a rejection, so you still have time. Send the screening company a pay stub, an offer letter or a tax form, and ask it to send the corrected report to the employer. Tell HR the same day, so that they can wait.",
    "w": [
      "",
      "After the final letter the job may be gone, and this notice exists so that you can react now.",
      "The mistake may be in the report only, and this can take weeks.",
      "HR can't correct the report, because only the company that made it can."
    ],
    "s": "https://consumer.ftc.gov/articles/employer-background-checks-and-your-rights",
    "from": ["quiz-2026-12-24:hro-25"]
  },
  {
    "id": "hro-26",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "HR writes to a new hire: \"For Form I-9, please bring your passport on day one.\" The new hire would rather show a driver's license and an unrestricted Social Security card. What should the new hire do?",
    "o": [
      "Bring the passport, because HR decides which documents it accepts.",
      "Bring all three, because more proof makes the check faster.",
      "Bring the two: they are enough, and the employee chooses.",
      "Send photos of the two today, so that HR can approve them first."
    ],
    "a": [2],
    "e": "With Form I-9, an employer checks a new hire's identity and permission to work. The employee chooses from its lists: one document from List A, such as a US passport, or one from List B and one from List C, such as these two. USCIS tells employers not to ask for a List A document then. Bring the originals.",
    "w": [
      "HR may not insist on one document if the employee shows others that are on the lists.",
      "Nobody may ask for more than the form needs, and it saves no time.",
      "",
      "The employer looks at the originals, and a photo of an ID by email is a risk."
    ],
    "s": "https://www.uscis.gov/i-9-central/completing-form-i-9/completing-section-2-employer-review-and-attestation",
    "from": ["quiz-2026-12-24:hro-26"]
  },
  {
    "id": "hro-27",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "A job in Virginia pays $48 an hour, more than the state's average wage, and federal law entitles you to overtime pay. The offer has a one-year non-compete: you may not work for a competitor. What does Virginia law say?",
    "o": [
      "It is valid, because you earn more than the state's average wage.",
      "It is valid, because one year is a common and reasonable time.",
      "It is banned, because Virginia has banned all non-competes since 2026.",
      "It is banned, because you are entitled to overtime pay."
    ],
    "a": [3],
    "e": "Since July 1, 2025, Virginia's ban covers anyone entitled to overtime pay, whatever they earn. Before that, it covered people below the state's average weekly wage ($1,507.01 in 2026), and it still does. Somebody above that line without a right to overtime can still be bound, so read the clause. This is general information, not legal advice.",
    "w": [
      "Pay is only one test, and anyone entitled to overtime is covered too, whatever they earn.",
      "A court looks at the length only if a non-compete is allowed at all, and here it isn't.",
      "There is no general ban: a worker above the average wage without a right to overtime can still be bound.",
      ""
    ],
    "s": "https://law.lis.virginia.gov/vacode/title40.1/chapter3/section40.1-28.7:8/",
    "from": ["quiz-2026-12-24:hro-27"]
  },
  {
    "id": "hro-28",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "Your interview ended on Thursday at 11 a.m. When should your thank-you email go out, and why?",
    "o": [
      "The same afternoon, because most interviewers score you within a day.",
      "On Friday evening, when people have more time to read their email.",
      "On Monday morning, so that they think of you in the new week.",
      "Five minutes later, with a text that you wrote before the interview began."
    ],
    "a": [0],
    "e": "In data from Ashby, a hiring software company, about two in three interview scorecards are in within 24 hours, so a later note can't shape most of them. Write 3 to 5 sentences, and name one point from the talk. A note rarely decides, but it can tip a close call.",
    "w": [
      "",
      "By then most of the scores are in, so your note changes little.",
      "Four days is late, because most interviewers have sent in their scores by then.",
      "It is quick, but it can't name a point from the talk, and that is what makes a note useful."
    ],
    "s": "https://www.ashbyhq.com/talent-trends-report/reports/recruiting-operations-benchmarks-talent-trends?view=full",
    "from": ["quiz-2026-12-24:hro-28"]
  },
  {
    "id": "hro-29",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "An hour after the interview, you notice that one of your technical answers was wrong. What do you do?",
    "o": [
      "Leave it, because a correction only draws attention to the mistake.",
      "Correct it in one sentence in today's thank-you note.",
      "Send a full page with the right solution and the steps behind it.",
      "Ask the recruiter for a second interview to answer it again."
    ],
    "a": [1],
    "e": "\"One more thought on your question about...\" is enough, and it shows that you check your own work. Robert Half, a staffing firm, advises you to say more about a topic from the talk instead of writing a generic note (November 2017; older, but the advice has not changed).",
    "w": [
      "The interviewer has probably noticed it already, and a short correction shows care.",
      "",
      "That is too long: they may not read a page, and one sentence makes the point.",
      "That asks for an hour of their time, for one answer."
    ],
    "s": "https://press.roberthalf.com/2017-11-20-Thank-You-Notes-Can-Tip-Scale-in-Job-Candidates-Favor-Yet-Few-Write-Them",
    "from": ["quiz-2026-12-24:hro-29"]
  },
  {
    "id": "hro-30",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "Your last round was two weeks ago. You sent a short follow-up a week ago, and nobody has answered. What does this mean, and what do you do?",
    "o": [
      "Not much: send one more note, and keep applying elsewhere.",
      "It is a no: write it off, and don't contact them again.",
      "They forgot you: write every two days until someone replies.",
      "They are close to a yes: pause your other applications."
    ],
    "a": [0],
    "e": "Silence is normal, so two weeks prove little. In data from Ashby, a hiring software company, an interviewed person who isn't hired is closed out after 21 days on average. The report doesn't say from which day it counts, or when that person hears. One more friendly note is fine, and the best answer to waiting is other applications.",
    "w": [
      "",
      "Two weeks of silence is common, even when the decision is still open.",
      "Writing that often is pushy, and it can get you taken off the short list.",
      "Nothing points to a yes, and if it turns out to be a no, you have lost weeks."
    ],
    "s": "https://www.ashbyhq.com/talent-trends-report/reports/recruiting-operations-benchmarks-talent-trends?view=full",
    "from": ["quiz-2026-12-24:hro-30"]
  },
  {
    "id": "hro-31",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "A government contractor sends you an offer that is \"contingent on award\". What does that mean?",
    "o": [
      "You get the job after you pass a background check",
      "The job exists only if the company wins the contract",
      "You get a bonus as soon as the contract is signed",
      "The job is yours, and only the first day is still open"
    ],
    "a": [1],
    "e": "The company has bid for the work, or is about to. If another company wins, there is no job. You can sign, but give notice only when you have a firm offer with a start date, and go on with your other applications until then.",
    "w": [
      "That would be contingent on a background check. The risk is smaller there, because the job exists already.",
      "",
      "The award is the decision about who gets the contract, and not a payment to you.",
      "The job itself is open, and not only its first day."
    ],
    "s": "https://blogs.usfcr.com/contingent-job-offers-government-contracting",
    "from": ["quiz-2026-12-24:hro-31"]
  },
  {
    "id": "hro-32",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "more", "devops": "more", "pm": "more", "analyst": "more", "solutions": "more", "data-ai": "more", "dc-capacity": "more", "dc-tech": "more", "bi-ae": "more" },
    "q": "A remote job shows a pay range from $110,000 to $190,000 (made-up numbers). They ask what you expect. What do you ask first?",
    "o": [
      "\"Which part of the range applies to where I live?\"",
      "\"Can I have the top of it, since you've printed it?\"",
      "\"What did the last person in this job earn?\"",
      "\"Could I get the pay for San Francisco?\""
    ],
    "a": [0],
    "e": "Some employers pay by place, so one posting can show the ranges of several places at once. At Toast, for a remote job, the zip code of your home decides. In Virginia, a posting for several places has to show a range for each of them.",
    "w": [
      "",
      "The top may belong to another city, and then your first number is wrong.",
      "That's another person's pay, with another history. You need the range that applies to you.",
      "The place decides, and not the wish. First find out what applies to yours."
    ],
    "s": "https://careers.toasttab.com/us-pay-zones",
    "from": ["quiz-2026-12-24:hro-32"]
  },
  {
    "id": "hro-33",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "less", "devops": "less", "pm": "less", "analyst": "less", "solutions": "less", "data-ai": "less", "dc-capacity": "less", "dc-tech": "less", "bi-ae": "less" },
    "q": "At the end of an online application, a page asks for your race, your gender, and whether you're a veteran. What happens if you choose \"I don't wish to answer\"?",
    "o": [
      "The system takes your application out at once",
      "The recruiter has to ask you about it in the first call",
      "Nothing: it's voluntary, and isn't part of the decision",
      "You can't complain about discrimination later on"
    ],
    "a": [2],
    "e": "These questions are voluntary. Government contractors have to say so when they ask about veterans, and also that a no has no bad effect. The answers are for statistics. We read the public forms of 28 employers on December 24, 2026, and every question of this kind had a choice not to answer.",
    "w": [
      "The choice stands in the form because you may use it.",
      "Nobody has to ask. The answers are meant to be kept apart from the ones that they judge you by.",
      "",
      "The law protects you whether you answer or not."
    ],
    "s": "https://www.law.cornell.edu/cfr/text/41/60-300.42",
    "from": ["quiz-2026-12-24:hro-33"]
  },
  {
    "id": "hro-34",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "less", "devops": "less", "pm": "less", "analyst": "less", "solutions": "less", "data-ai": "less", "dc-capacity": "less", "dc-tech": "less", "bi-ae": "less" },
    "q": "An employer collects references with an online form, and wants three people by tomorrow. What do you do first?",
    "o": [
      "Enter three names, and wait until they've all answered",
      "Call all three, and ask which email they read every day",
      "Fill in the forms for them, because the time is short",
      "Write to the recruiter that one day isn't enough time"
    ],
    "a": [1],
    "e": "The form reaches your people by email, and that email can land in the spam folder: Wisconsin's state government and the reference tool Crosschq both warn about it. So they have to know that it's coming, and at which address. Then look every day who has answered.",
    "w": [
      "If one email lands in the spam folder, nobody notices it until the time is up.",
      "",
      "That's a false reference. And one of these tools marks answers from the same internet address as yours.",
      "Try it first. Three short calls are often enough. Ask for more time if one of them can't be reached."
    ],
    "s": "https://dpm.wi.gov/Documents/BMRS/Selection%20Tools/SkillSurvey%20-%20Candidate%20Instructions%20Page.pdf",
    "from": ["quiz-2026-12-24:hro-34"]
  },
  {
    "id": "hro-35",
    "t": "hiring",
    "topics": ["hiring"],
    "roles": ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"],
    "imp": { "support": "less", "devops": "less", "pm": "less", "analyst": "less", "solutions": "less", "data-ai": "less", "dc-capacity": "less", "dc-tech": "less", "bi-ae": "less" },
    "q": "The recruiter says: \"All your interviews were good. Now we're looking for a team for you.\" What do you do with your other applications?",
    "o": [
      "Take them back, because the offer is only a formality",
      "Go on with all of them, until you have a written offer",
      "Stop them for two weeks, to show that you're serious",
      "Drop them, and tell the recruiter that you can wait"
    ],
    "a": [1],
    "e": "A good last round isn't an offer yet. At Google, says a prep guide, finding a team often takes four to six weeks, and sometimes months. And a former Meta manager says that your candidacy ends at some point if no manager takes you.",
    "w": [
      "At some companies there's no offer without a team, even after good interviews.",
      "",
      "Nobody asks for that, and you lose two weeks.",
      "Then you have no second choice. Ask how long it usually takes, and when it ends."
    ],
    "s": "https://thebehavioral.substack.com/p/metas-interview-loop-structure-team",
    "from": ["quiz-2026-12-24:hro-35"]
  }
]);
