// Industry knowledge interview guide, part 1: the title, the headings, how to answer, the topic on the industry question
// itself, and the sources that more than one industry uses. One file per industry adds its topics, ideas, practice
// questions and sources: industry-fin.js, industry-dc.js, industry-health.js, industry-saas.js, industry-gov.js,
// industry-sec.js, industry-ad.js and industry-build.js. Every page was opened on 2026-12-23. Load this file first.
// In the texts, [[key]] points to one of the sources. g is the group on the page, from the strongest evidence to the weakest.
// The tags come from two counts: how many employers in the tracker belong to the industry, and how often the saved postings
// name the item. research/41-industry-knowledge-2026-12-23.md has both, and every source with its date.
// basis: 'sample' is a sample answer, 'frame' has [blanks] to fill in, 'know' is plain knowledge.
window.INTERVIEW = window.INTERVIEW || {};
(function () {
  var COUNT = "Our own counts";
  window.INTERVIEW.industry = { id: "industry", roles: ["support", "devops", "pm", "analyst", "solutions", "data-ai", "dc-capacity", "dc-tech", "bi-ae"], topic: "industry", name: "Industry knowledge",
    title: "What do you know about our industry? Eight industries, as of December 2026",
    lead: "What interviewers expect you to know about the industry of the employer: how it makes money, the numbers it watches, the rules people name, and what changed in 2025 and 2026. Eight industries, taken from the employers you applied to, the most important first.",
    checked: "2026-12-23",
    sourceGroups: ["Regulators, laws and standards bodies", "Employers' own filings, pages and postings", "Industry data and surveys", "News and trade press", COUNT],
    labels: {
      quickSub: "Read this first, and again right before the call: three facts for each industry, the most important industry first.",
      answerSub: "Six steps for \"What do you know about our industry?\" They work for an employer in any of the eight industries.",
      topicsSub: "Each industry has a topic on how it makes money, one on the rules people name, and one on what changed in 2025 and 2026; fintech and healthcare have one more. Each topic ends with a likely question and a spoken answer.",
      breaks: "Mistakes that cost points",
      checks: "Before the interview",
      practiceSub: "{n} quick questions, easy to hard. Say the answer out loud before you open it.",
      sourcesSub: "{n} sources, from the strongest evidence to the weakest. A regulator's or an employer's own page is the strongest. Each page was opened on 2026-12-23, unless the text says it was only reported.",
      sourcesTip: "Tap one to open the page.",
      footer: "Unofficial study notes. Every company and number in a sample answer that is not cited is made up for practice. Not affiliated with any employer, regulator or site named here."
    },
    sources: {
      count: { g: COUNT, t: "Research note 41: the employers in each industry, what their postings name, the counts behind the tags, and every source with its date", u: "https://github.com/austin931114/job-search/blob/main/research/41-industry-knowledge-2026-12-23.md" },
      "ncua-updates-interest-rate-risk-supervisory-fram": { g: "Industry data and surveys", t: "NCUA: Updates to the interest rate risk supervisory framework", u: "https://ncua.gov/regulation-supervision/letters-credit-unions-other-guidance/updates-interest-rate-risk-supervisory-framework-0" },
      "ecfr-section-741": { g: "Regulators, laws and standards bodies", t: "eCFR: 12 CFR 741.3", u: "https://www.ecfr.gov/current/title-12/chapter-VII/subchapter-A/part-741/subpart-A/section-741.3" }
    },
    topicGroups: [
      { id: "how", title: "The industry question itself" },
      { id: "fin", title: "Fintech: payments, lending, crypto, identity and insurance" },
      { id: "dc", title: "Cloud, data centers and chips" },
      { id: "health", title: "Healthcare and health data" },
      { id: "saas", title: "B2B SaaS and developer tools" },
      { id: "gov", title: "Public sector and civic tech" },
      { id: "sec", title: "Security and identity" },
      { id: "ad", title: "Adtech and marketing tech" },
      { id: "build", title: "Construction and engineering" }
    ],
    ideas: [
      { same: "industry#answer", imp: "more", t: "Business first, then one number, one change and one rule", d: "Most saved postings name customers, data and AI, about a third name risk or outcomes, and only about 1 in 8 names a law, a standard or a regulator, most often HIPAA. Show that you understand how the employer earns its money. A rule counts when you can say what it changes in your daily work. [[count]]" }
    ],
    topics: [],
    practice: [],
    method: {
      intro: "\"What do you know about our industry?\" comes in the recruiter call or with the hiring manager, in every job family. They listen for three things: that you looked, that you understand how the employer earns its money, and that you can tie your own work to it. Say these steps in about a minute.",
      steps: [
        { imp: "more", t: "Say how they make money", d: "Who pays whom, and for what, in one sentence: \"You sell fraud checks to banks and lenders, priced per check.\"" },
        { imp: "more", t: "Give one number, with its date", d: "Take it from the employer's latest annual or quarterly report, or its own site. One number shows more than five adjectives." },
        { imp: "more", t: "Name one change from 2025 or 2026", d: "A new rule, a deadline, a court decision, a merger or a price change, and what it means for this employer." },
        { imp: "more", t: "Name one rule as what it changes in the work", d: "Not the law itself, but its effect on you: \"Every decline needs a reason that the customer can read.\"" },
        { imp: "less", t: "Tie it to your work", d: "Where your data, AI or support experience meets that number, change or rule. One sentence." },
        { imp: "more", t: "End with a question back", d: "One question that only somebody who prepared would ask. It turns the answer into a talk." }
      ],
      table: { title: "Fit the answer to the round", head: ["Round", "How long", "What to put first"], rows: [
        ["Recruiter call", "30 to 45 seconds", "How they make money, and why you want to work on it"],
        ["Hiring manager", "About 60 seconds, then a question", "The change, and what it means for this team"],
        ["Panel or final round", "About 60 seconds, with a number", "The number, the change and the rule, tied to your work"],
        ["\"Why this industry?\"", "About 30 seconds", "A reason from your past work, then one from the industry"]
      ] },
      phrases: [
        "\"As I understand it, most of your revenue comes from ...\"",
        "\"In your last quarterly report, ... That tells me ...\"",
        "\"The biggest change this year seems to be ... For you, that means ...\"",
        "\"The rule I would keep in mind in this job is ..., because in practice it means ...\"",
        "\"I haven't worked in this industry yet, so I read up on ...\"",
        "\"Where my background fits is ...\"",
        "\"How has ... changed the work of this team?\""
      ],
      tip: "Write one card per employer: the business in one line, one number with its date, one change, one rule and one question. Read it aloud with a clock before the call, and cut it to about a minute."
    }
  };
  var G = window.INTERVIEW.industry;
  G.topics.push({
    id: "answer",
    group: "how",
    imp: "more",
    title: "The industry question: what they listen for",
    see: "hire#t-manager support#t-y-product",
    what: "\"What do you know about our industry?\" tests whether you looked, whether you understand how the employer earns its money, and whether you can tie your work to it. A good answer takes about a minute: the business, one number, one change, one rule, and a question back.",
    why: "Every job family on this site can get this question. In the saved postings, business words such as customers, revenue, risk and outcomes come up far more often than any law or standard. [[count]]",
    table: {
      head: ["Part", "What to say", "Example, made up"],
      rows: [
        ["The business", "Who pays whom, and for what", "\"You sell fraud checks to banks, priced per check.\""],
        ["One number", "A metric from their latest report, with its date", "\"Losses on new loans were flat last quarter.\""],
        ["One change", "Something from 2025 or 2026, and what it means for them", "\"Federal rules stepped back, so states and bank partners set more of them now.\""],
        ["One rule", "What it changes in your work, not the law itself", "\"Every decline needs a reason that the customer can read.\""],
        ["A question back", "One that only somebody who prepared would ask", "\"How has the move to pricing per outcome changed your support volume?\""]
      ]
    },
    more: [
      "**Business first, rules second.** In the saved postings for payments, public sector, security and SaaS jobs, almost none names a law or a standard. They name customers, data, risk, outcomes and AI. A rule matters in the interview when you can say what it changes in your daily work. [[count]]",
      "**Numbers age.** Every number in the industry topics was checked on 2026-12-23, and most of them change every quarter. Before a call, take the newest one from the employer's own report and say its date.",
      "**A newcomer may say so.** \"I read that ..., but I haven't worked in this industry yet. How does it show up in this team's work?\" is a good answer, not a weak one."
    ],
    breaks: [
      "Reading back the company's mission statement. They wrote it, so they don't need to hear it again.",
      "Listing laws by name without saying what they change in the job.",
      "Quoting a number from an old article as if it were current.",
      "Talking for three minutes. Say one minute, then let them ask."
    ],
    checks: [
      "Read the employer's latest results (an annual report, a quarterly report or a letter to investors), or for a private company its newest press releases. Pick one number and note its date.",
      "Read the topics for the employer's industry, and pick one change and one rule that touch this job.",
      "Write the answer on one card, say it aloud with a clock, and cut it to about 60 seconds."
    ],
    next: [
      { q: "\"Why this industry?\"", a: "One reason from your past work, such as models where a wrong answer cost real money, and one about where the industry is going." },
      { q: "\"Who are our competitors?\"", a: "Name two, and one way this employer differs. A public company lists its competitors in its annual report." },
      { q: "\"What would worry you about this industry?\"", a: "One real risk from the change that you named, and how this job helps with it." }
    ],
    q: "\"What do you know about our industry?\" A frame that fits any employer.",
    a: "From what I've read, [employer] earns most of its money from [who pays, and for what], so the numbers that matter most are [one or two metrics]. In your latest report, [one number, with its date], which tells me [what it means]. The biggest change this year seems to be [one change from 2025 or 2026]. For a company like yours, that means [its effect, such as new costs, new customers or new rules]. The rule I would keep in mind in this job is [one rule], because in practice it means [what it changes in the daily work]. My background is in [your work], so I'd expect to help most with [where your skills meet that]. I haven't worked in [the industry] yet, so I'm curious: [a question back that only somebody who prepared would ask]?",
    short: "From what I've read, [employer] earns most of its money from [who pays, and for what]. In your latest report, [one number, with its date], which tells me [what it means]. The biggest change this year seems to be [one change], and the rule I'd keep in mind is [one rule], because in practice it means [what it changes in the daily work]. So I'm curious: [a question back]?",
    points: ["**The business.** Who pays this employer, and for what, in one sentence.", "**One number.** A metric from its latest report, with its date and what it tells you.", "**One change.** Something from 2025 or 2026, and what it means for this employer.", "**One rule.** What it changes in the daily work, not the law itself.", "**Fit and question.** Say where your skills help, then ask something only a prepared person would ask."],
    basis: "frame",
    s: "count"
  });
})();
