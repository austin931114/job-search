// Study guide sections first written for aws-support-prep. html sections keep their markup; blocks sections are data.
// Links between pages carry no role; the guide page adds the reader's role.
window.GUIDE = (window.GUIDE || []).concat([
  {
    "id": "sup-lp",
    "title": "Leadership Principles",
    "roles": [
      "support"
    ],
    "topics": [
      "lp",
      "behavioral"
    ],
    "order": 6,
    "from": "aws-support-prep/cheatsheet.html#lp",
    "sub": "The 16 principles, the phrases that matter for support, and how Amazon uses them in hiring: the tests, the loop and the Bar Raiser.",
    "when": "About 20 minutes",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 6,
    "check": [
      {
        "q": "Which principle asks leaders to be skeptical when metrics and anecdote differ?",
        "a": "Dive Deep."
      },
      {
        "q": "Who is the Bar Raiser?",
        "a": "An interviewer in the loop from outside the hiring team, a neutral party who protects the hiring bar for the long term."
      },
      {
        "q": "How long is the loop, and when do you hear back?",
        "a": "Often four to six interviews of 45 to 60 minutes, with two to seven people. Amazon aims to answer within five business days, and within two after a phone interview."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Which Leadership Principle matters most in support, and why?",
        "p": "Customer Obsession, because the job starts with what the customer can't do. In a case, I start with their business impact, not with the service. If production is down, I get them working first with a workaround, and then I look for the cause. Ownership comes right after it: if the problem sits in another team's service, I open the escalation and stay the customer's contact.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Customer Obsession means that I start with the customer's business impact and work backwards.",
          "Ownership means that I open the escalation myself, so the customer never hears \"that's not my job\".",
          "Dive Deep means that I ask for the exact error, the time and the request ID, and I read the logs before I name a cause.",
          "Earn Trust means that I say when I don't know yet, and I give the time of my next update.",
          "Have Backbone means that I say no politely to a risky shortcut and offer a safe way to meet the deadline."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How do you structure a story about a principle?** I use STAR: Situation, Task, Action, Result. I say \"I\" for my own part, give a number, and end with what I learned, in 2 to 3 minutes. Not every story has to be a success.",
          "**Tell me about a time you disagreed with a decision.** Name the risk and your evidence, then the alternative you proposed. Then say how you helped the final decision work, and give the result as a number.",
          "**What does Bias for Action mean?** It means acting without a long study when a decision can be reversed, as many decisions can.",
          "**What does Insist on the Highest Standards mean in support?** Defects don't get sent down the line, and problems are fixed so that they stay fixed."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Have Backbone means you keep arguing until you win.\" That is only half of the principle. You challenge a decision respectfully, and once it is made, you commit to it fully.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"We fixed the problem.\" That says neither your own part nor the size of the result. Say \"I\" for what you did, and give a number where you can.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Principles come up only in the behavioral round.\" People who were hired report questions about them in technical rounds too, so have a story ready for each main principle.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "More to know",
        "p": "**The exact format of your loop.** Four to six interviews is only the usual number. No Amazon page gives one for support engineers, so ask your recruiter. Amazon's page on the loop still names Zoom and Amazon Chime for video calls, but AWS ended Chime on February 20, 2026. Use the link that you get.",
        "tier": "more"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Amazon judges candidates against its 16 Leadership Principles. Expect questions about them in technical rounds too.</li>\n            <li>Answer with one true story in STAR order: Situation, Task, Action, Result. Say \"I\", not \"we\", and give a number.</li>\n            <li>The final round, the loop, is four to six interviews of 45 to 60 minutes. One interviewer is a Bar Raiser from outside the hiring team.</li>\n            <li>For support work, Customer Obsession, Ownership, Earn Trust, Dive Deep and Have Backbone; Disagree and Commit describe the job most directly. Have a story ready for each.</li>\n          </ul>\n        </div>\n        <p>Amazon's page lists 16 principles in this order: Customer Obsession. Ownership. Invent and Simplify. Are Right, A Lot. Learn and Be Curious. Hire and Develop the Best. Insist on the Highest Standards. Think Big. Bias for Action. Frugality. Earn Trust. Dive Deep. Have Backbone; Disagree and Commit. Deliver Results. Strive to be Earth's Best Employer. Success and Scale Bring Broad Responsibility.</p>\n        <h3>Phrases from the official text that matter most for support work <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Customer Obsession:</b> \"Leaders start with the customer and work backwards.\"</li>\n          <li><b>Ownership:</b> \"They never say 'that's not my job.'\"</li>\n          <li><b>Bias for Action:</b> \"Many decisions and actions are reversible and do not need extensive study.\"</li>\n          <li><b>Earn Trust:</b> \"Leaders listen attentively, speak candidly, and treat others respectfully. They are vocally self-critical, even when doing so is awkward or embarrassing.\"</li>\n          <li><b>Dive Deep:</b> \"Leaders operate at all levels, stay connected to the details, audit frequently, and are skeptical when metrics and anecdote differ.\"</li>\n          <li><b>Insist on the Highest Standards:</b> \"Leaders ensure that defects do not get sent down the line and that problems are fixed so they stay fixed.\"</li>\n          <li><b>Have Backbone; Disagree and Commit:</b> \"Once a decision is determined, they commit wholly.\"</li>\n        </ul>\n        <p class=\"small\"><b>Key terms:</b> <b>Leadership Principles</b> (Amazon's 16 rules for how its people work, and what every hiring decision is measured against); <b>Customer Obsession</b> (start with the customer and work backwards); <b>Ownership</b> (act for the whole company, and never say \"that's not my job\"); <b>Dive Deep</b> (stay close to the details, and doubt a number that disagrees with what people report); <b>Earn Trust</b> (listen, speak candidly, and admit your own mistakes); <b>Have Backbone; Disagree and Commit</b> (challenge a decision respectfully, then commit fully once it is made).</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Which Leadership Principle matters most in support, and why?</b></p>\n          <p>Customer Obsession, because the job starts with what the customer can't do. In a case, I start with their business impact, not with the service. If production is down, I get them working first, with a workaround, and then I look for the cause. Ownership comes right after it. When the problem sits in another team's service, I open the escalation myself and I stay the customer's contact, so they never hear \"that's not my job\". Dive Deep is how I work: I ask for the exact error, the time and the request ID, and I read the logs before I name a cause. Earn Trust is how I talk: if I don't know yet, I say so, and I give the time of my next update. And Have Backbone matters when a customer wants a risky shortcut, such as opening a database to the internet. I say no politely, and I offer a safe way to meet their deadline.</p>\n        </div>\n        <h3>The two newest principles <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Amazon added these two on July 1, 2021. For an engineer's interview they matter less than the principles above. Know what they mean, and have one story that fits each.</p>\n        <ul>\n          <li><b>Strive to be Earth's Best Employer:</b> build a safer, fairer and more productive workplace, lead with empathy, and help colleagues grow, at Amazon or elsewhere. A story about coaching a new colleague, or about making a team's work easier, fits here.</li>\n          <li><b>Success and Scale Bring Broad Responsibility:</b> think about the side effects of what you do, and \"leave things better than how they found them\". A story about fixing a cause so that the next person doesn't hit the same problem fits here.</li>\n        </ul>\n        <h3>How Amazon uses the principles in hiring <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li>Amazon's interview guide says its process \"evaluates candidates through the lens of these principles\". People who were hired report questions about them inside technical rounds as well.</li>\n          <li><b>Online assessments</b> come first for many jobs. A work style assessment, built on the principles, takes 10 to 20 minutes. A work sample simulation, with tasks like those in the job, takes 20 to 60 minutes.</li>\n          <li><b>Phone screen:</b> Amazon's guide gives 30 to 45 minutes. AWS aims to answer within two business days after it.</li>\n          <li><b>The loop:</b> four to six interviews of 45 to 60 minutes each (its guide of April 2025; its page on the loop now says two to seven people), in person or by video. Amazon aims to answer within five business days. Both can take longer for senior jobs or in busy hiring periods.</li>\n          <li><b>Bar Raiser:</b> one interviewer in the loop comes from outside the hiring team. AWS calls them a neutral party who looks at the long term, not only at the open job.</li>\n          <li><b>STAR:</b> Amazon calls the STAR method (Situation, Task, Action, Result) the cornerstone of these interviews, with answers that typically last 2 to 3 minutes. Use \"I\" statements for your own part, give metrics where you can, and end with what you learned.</li>\n        </ul>\n        <p class=\"small\"><b>Key terms:</b> <b>interview loop</b> (Amazon's final round: several interviews in a row, virtual or in person); <b>Bar Raiser</b> (an interviewer from outside the hiring team who makes sure Amazon's hiring standard is kept); <b>STAR</b> (Situation, Task, Action, Result: the order of a story); <b>work style assessment</b> (an online survey of how you like to work, built on the principles); <b>work sample simulation</b> (online tasks like those in the job, such as answering a customer or picking which case comes first).</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds: a frame to fill in</span>\n          <p><b>Tell me about a time you disagreed with a decision.</b></p>\n          <p>In [month and year], my team at [company] planned to [the decision], so that [the goal]. I was [your role], and I thought it would [the risk], because [your evidence]. I asked [the person who decided] for fifteen minutes, and I brought [data: a test, a number, a log]. I proposed [your alternative], and I said what it would cost. [They agreed, or they kept the first plan.] Once it was decided, I [what you did to make it work], and I watched [the risk] with [how you checked it]. The result was [a number: hours saved, errors avoided, a date that held]. What I learned is [one sentence], and since then I [what you do differently].</p>\n        </div>\n        <div data-diagram=\"lp-star\"></div>\n        <p class=\"small muted\">Sources: <a href=\"https://www.aboutamazon.com/about-us/leadership-principles\" target=\"_blank\" rel=\"noopener\">aboutamazon.com/about-us/leadership-principles</a>, <a href=\"https://atoz.amazon/en-us/discover/leadership-principles\" target=\"_blank\" rel=\"noopener\">atoz.amazon Leadership Principles</a>, <a href=\"https://www.aboutamazon.com/news/company-news/two-new-leadership-principles\" target=\"_blank\" rel=\"noopener\">the two new principles (2021)</a>, <a href=\"https://www.aboutamazon.com/news/workplace/amazon-interview-guide\" target=\"_blank\" rel=\"noopener\">Amazon's interview guide (April 2025)</a>, <a href=\"https://aws.amazon.com/careers/how-we-hire/\" target=\"_blank\" rel=\"noopener\">how AWS hires</a>, <a href=\"https://atoz.amazon/en-us/jobs/hiring-process/interview-loop\" target=\"_blank\" rel=\"noopener\">atoz.amazon interview loop</a>. The names and order of all 16 principles, and the hiring facts, were checked again on 2026-12-23.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Which principle says \"They never say 'that's not my job'\"?</summary><p class=\"ans\">Ownership.</p></details>\n        <details><summary>Which principle asks leaders to be skeptical when metrics and anecdote differ?</summary><p class=\"ans\">Dive Deep.</p></details>\n        <details><summary>What does Amazon say about the STAR method?</summary><p class=\"ans\">It calls STAR (Situation, Task, Action, Result) the cornerstone of its behavioral interviews. Say \"I\" for your own part, and give numbers where you can.</p></details>\n        <details><summary>Who is the Bar Raiser?</summary><p class=\"ans\">An interviewer in the loop from outside the hiring team, a neutral party who protects the hiring bar for the long term.</p></details>\n        <details><summary>How long is the loop, and when do you hear back?</summary><p class=\"ans\">Four to six interviews of 45 to 60 minutes. Amazon aims to answer within five business days, and within two after a phone interview.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"workstyles.html\">Try the work styles drill <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"sup-lp\"></div>\n"
  },
  {
    "id": "sup-sup",
    "title": "AWS Support: severity, plans and a good support case",
    "roles": [
      "support"
    ],
    "topics": [
      "support"
    ],
    "order": 7,
    "from": "aws-support-prep/cheatsheet.html#sup",
    "sub": "Severities, the support plans, a good case, and how AWS frames incidents.",
    "when": "10 minutes, then the simulation",
    "tag": "<span class=\"tag src-amazon\">Verified</span>",
    "sources": 7,
    "check": [
      {
        "q": "What is the difference between a playbook and a runbook?",
        "a": "A playbook holds the investigation steps for a failure scenario. A runbook is the procedure for a known outcome, and it should be reversible."
      },
      {
        "q": "A customer's live checkout pages take 8 seconds to load instead of 1, but orders still go through. Which severity fits?",
        "a": "Production system impaired: an important function is degraded but still works. If checkout failed entirely, the case would move up to production system down or higher."
      },
      {
        "q": "A 5 Whys answer reaches \"human error\". What do you ask next?",
        "a": "Why the error was possible. The analysis is about causes, not people."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A customer opens every case as business-critical system down. What do you do?",
        "p": "I work the case as it was filed, and I ask what their business can't do right now and whether there is a way around it. If their checkout is down, the severity is right. If it's a slow report, I explain the levels in their terms, without scolding. I tell them why it helps them: when every case is critical, the one that really is critical can't stand out.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "I take the case at its filed severity first, because I can't know that it is wrong until I look.",
          "I ask about business impact: what can't you do, and is there a workaround?",
          "I explain that business-critical means critical functions are not available and the business is at risk.",
          "I tell the customer that correct severities help their truly critical case stand out.",
          "I raise the pattern with their account team, if they have one, because it often means they don't trust the response times."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**How fast does AWS Support answer a case, and what does that depend on?** On the severity and, for the most serious level, on the support plan. On every paid plan the first answer comes within 24 hours for general guidance, 12 hours for a system impaired, 4 hours for a production system impaired and 1 hour for a production system down. A business-critical system down gets it in under 30 minutes on Business Support+, under 15 minutes on Enterprise Support and 5 minutes on Unified Operations. These are targets for the first answer, not for the fix.",
          "**Can the customer change the severity of an open case?** Yes, on Enterprise Support and Unified Operations. On Business Support+, the customer asks the engineer instead.",
          "**What makes a good support case?** A detailed description of the problem and the resources involved. For a performance problem, it also has timestamps and logs.",
          "**\"The AI chat used up ten minutes of my response time. Is that right?\"** No. The target counts from the moment the case is submitted, not from the chat with the AI assistant. On Business Support+ the customer can also skip the assistant and open a case directly. Then make sure that the case has the right severity.",
          "**How does a Unified Operations customer get the 5-minute answer?** With a technical case: service Incident Detection and Response, category Active Incident, severity Business-critical system down.",
          "**What happens to a customer who is still on an old plan?** Developer Support, Business Support and Enterprise On-Ramp end on January 1, 2027, except in AWS GovCloud (US). Customers on Developer Support and Business Support have to opt in to Business Support+ before that day. A Developer Support account that has not done it drops to Basic Support. AWS moves Enterprise On-Ramp accounts to Enterprise Support itself, at renewal or in batches."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"Production system down means AWS fixes it within 1 hour.\" The hour is a target for the first response, not for the solution. Severity never sets a resolution time.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"I lower the severity at once, because the customer always exaggerates.\" You can't know that it is wrong until you look. Work the case as filed and ask about the business impact first.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "Naming Developer Support or Business Support as a plan to buy. They have taken no new customers since December 2, 2025. The lowest paid plan is now Business Support+.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "What a plan costs",
        "p": "Each plan costs a share of the monthly AWS bill, with a minimum. On Unified Operations the minimum is $50,000 a month (December 2026).",
        "tier": "more"
      },
      {
        "h": "What was different before",
        "p": "Before December 2025, the target for the most serious level was 1 hour on Business Support and 30 minutes on Enterprise On-Ramp.",
        "tier": "more"
      },
      {
        "h": "Credits in the plan",
        "p": "Each plan comes with AWS Ops Agent credits every month: 30% of the support charge on Business Support+, 75% on Enterprise Support and 100% on Unified Operations (December 2026).",
        "tier": "more"
      }
    ],
    "html": "      <div class=\"callout tip\"><span class=\"label\">For the technical interview</span><p>How to lead an incident, write the update, run the review and advise a customer, with model answers and 8 role plays: <a href=\"interview.html?guide=incident\">all topics on incidents and customer advice</a>.</p></div>\n      <div class=\"callout tip\"><span class=\"label\">The rounds, and the customer</span><p>How each round runs, the questions about you, writing to an angry customer, and five live cases to do out loud: <a href=\"interview.html?guide=support\">all topics on rounds and customers</a>.</p></div>\n      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Severity sets the first-response target, not the resolution time. \"Production system down\" gets 1 hour on Business Support+, Enterprise Support and Unified Operations. \"Business-critical system down\" gets under 30 minutes, under 15 minutes, or 5 minutes, depending on the plan.</li>\n            <li>Severity follows business impact: who can't do what, and is there a workaround? AWS asks customers to choose the highest level only when there is no workaround or production is hit directly.</li>\n            <li>A good case describes the problem in detail, names the resources, and includes timestamps and logs.</li>\n            \n          </ul>\n        </div>\n        <h3>Case severity and first-response targets <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table>\n          <tr><th>Severity (code)</th><th>AWS definition</th><th>Business Support+</th><th>Enterprise Support</th><th>Unified Operations</th></tr>\n          <tr><td><b>General guidance</b> (low)</td><td>General development question or feature request</td><td colspan=\"3\">24 hours</td></tr>\n          <tr><td><b>System impaired</b> (normal)</td><td>Non-critical functions behave abnormally, or a time-sensitive development question</td><td colspan=\"3\">12 hours</td></tr>\n          <tr><td><b>Production system impaired</b> (high)</td><td>Important functions are impaired or degraded</td><td colspan=\"3\">4 hours</td></tr>\n          <tr><td><b>Production system down</b> (urgent)</td><td>Business significantly impacted. Important functions not available</td><td colspan=\"3\">1 hour</td></tr>\n          <tr><td><b>Business-critical system down</b> (critical)</td><td>Business at risk. Critical functions not available</td><td>Less than 30 minutes</td><td>Less than 15 minutes</td><td>5 minutes</td></tr>\n        </table></div>\n        <p class=\"small muted\">These are first-response targets, not resolution times: AWS makes \"every reasonable effort\" to answer first within them. The plan lineup changed on December 2, 2025, when Developer Support and Business Support stopped taking new customers. Both end on January 1, 2027, and Business Support accounts are not moved to Business Support+ on their own. Enterprise On-Ramp ends on the same date, and its customers move to Enterprise Support during 2026. All three stay available in AWS GovCloud (US). Checked on 2026-12-23. Sources: <a href=\"https://docs.aws.amazon.com/awssupport/latest/user/support-plans-eos.html\" target=\"_blank\" rel=\"noopener\">end of support</a>, <a href=\"https://aws.amazon.com/premiumsupport/faqs/\" target=\"_blank\" rel=\"noopener\">support FAQ</a>, <a href=\"https://docs.aws.amazon.com/awssupport/latest/user/case-management.html\" target=\"_blank\" rel=\"noopener\">case management</a>, <a href=\"https://aws.amazon.com/premiumsupport/plans/\" target=\"_blank\" rel=\"noopener\">support plans</a>, <a href=\"https://docs.aws.amazon.com/awssupport/latest/user/aws-support-plans.html\" target=\"_blank\" rel=\"noopener\">plan features</a>.</p>\n        <p>Three rules from the same pages. Basic Support can't open technical cases at all. Choose the highest severity only for a case that has no workaround or directly affects production. Only Enterprise Support and Unified Operations customers can change the severity of an open case; on Business Support+, the customer asks the engineer instead.</p>\n        <p class=\"small\"><b>Key terms:</b> <b>severity</b> (how badly the business is hit, chosen when the case is opened); <b>first-response target</b> (how fast AWS aims to answer first, not to solve the problem); <b>workaround</b> (a way to keep working while the cause is still there); <b>production system down</b> (important functions of a live application aren't available); <b>business-critical system down</b> (critical functions aren't available, and the business is at risk).</p>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A customer opens every case as business-critical system down. What do you do?</b></p>\n          <p>First I work the case as it was filed, because I can't know it's wrong until I've looked. I ask one question: what can't your business do right now, and is there a way around it? If their checkout is down, the severity is right, and I work it now. If it's a slow report, I explain the levels in their terms. Business-critical means critical functions aren't available and the business is at risk. Production impaired means important functions are slow or degraded, but they still work. I don't scold them. I tell them why it helps them: when every case is critical, the case that really is critical has no way to stand out. On Enterprise Support and Unified Operations they can change the severity themselves. On Business Support+ they can't, so I write the real impact into the case. Then I raise the pattern with their account team, if they have one, because it often means they don't trust the response times.</p>\n        </div>\n        <h3>Plans <span class=\"tier tier-less\">Less important</span></h3>\n        <p class=\"small muted\">Prices and features as of December 2026.</p>\n        <ul>\n          <li><b>Basic Support:</b> free for every account: billing and account questions and quota increases, but no technical cases.</li>\n          <li><b>Business Support+:</b> 24x7 phone, web, and chat access to Cloud Support Engineers, AI-assisted responses, minimum $29 a month per account.</li>\n          <li><b>Enterprise Support:</b> adds a designated Technical Account Manager, strategic business reviews, AWS Security Incident Response access, and AWS Countdown event management. The minimum price fell to $5,000, from $15,000.</li>\n          <li><b>Unified Operations:</b> adds a Domain Specialist Engineer, critical workload reviews with personalized runbooks, and one AWS Countdown Premium subscription.</li>\n        </ul>\n        <h3>A good support case (AWS guidance) <span class=\"tier tier-less\">Less important</span></h3>\n        <p>Describe the problem in as much detail as possible. Include the resource information. Include timestamps and logs for performance problems. For guidance requests, describe the environment and the purpose.</p>\n        <h3>Terms from the Well-Architected Framework <span class=\"tier tier-less\">Less important</span></h3>\n        <div data-diagram=\"sup-incident\"></div>\n        <div class=\"tw\"><table class=\"kv\">\n          <tr><td>Event, incident, problem</td><td>An event is an observation of a change. An incident is an event that needs a response. A problem is an event that needs a response and either recurs or cannot be resolved now</td></tr>\n          \n          \n          <tr><td>Correction of error (COE)</td><td>What happened, the impact, the root cause, supporting data, pillar implications, lessons learned, corrective actions. It asks about detection, diagnosis, mitigation, and prevention</td></tr>\n          \n          \n          \n        </table></div>\n        <p class=\"small muted\">Sources: <a href=\"https://docs.aws.amazon.com/wellarchitected/latest/framework/concepts.html\" target=\"_blank\" rel=\"noopener\">Well-Architected concepts</a>, <a href=\"https://docs.aws.amazon.com/wellarchitected/latest/framework/ops07-bp01.html\" target=\"_blank\" rel=\"noopener\">OPS07-BP01 post-incident analysis</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        \n        <details><summary>A customer's live checkout pages take 8 seconds to load instead of 1, but orders still go through. Which severity fits?</summary><p class=\"ans\">Production system impaired: an important function is degraded but still works. If checkout failed entirely, the case would move up to production system down or higher.</p></details>\n        \n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"scenarios.html?types=judge,mc,rank\">Practice the work simulation <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"sup-sup\"></div>\n"
  },
  {
    "id": "sup-bd",
    "title": "Big data",
    "roles": [
      "support"
    ],
    "topics": [
      "bigdata",
      "streaming"
    ],
    "order": 8,
    "from": "aws-support-prep/cheatsheet.html#bd",
    "sub": "EMR, Spark, YARN, HDFS, and Hive.",
    "when": "About 20 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 3,
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Explain the node types of an EMR cluster, and where the data should live.",
        "p": "An EMR cluster has three kinds of nodes. The primary node coordinates the cluster. Core nodes run tasks and also store HDFS data. Task nodes only run tasks, so they are the safe place for Spot Instances: losing one only repeats its work. HDFS lives on the cluster's own disks and disappears with the cluster. So data that must last belongs in S3, and HDFS holds only temporary data.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The primary node runs the main services, such as the YARN ResourceManager and the HDFS NameNode.",
          "Core nodes run tasks and store HDFS data, so removing one can lose blocks.",
          "Task nodes hold no data. AWS suggests Spot Instances for them, and On-Demand for primary and core nodes.",
          "HDFS ends with the cluster, and a small cluster keeps only one copy of each block.",
          "Lasting data goes to S3, through EMRFS or the S3A connector."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**An EMR step or a Glue job failed. How do you find the cause?** For EMR, the step's `stderr` log usually names the error. If it points at the executors, I read their YARN container logs. Exit code 137 or \"Container killed by YARN\" means memory, and one task that runs much longer than the others means skew. For Glue, I read the error message of the job run and its logs in CloudWatch.",
          "**The cluster ended by itself. How do you find out why?** Its state change reason says it, in the console or with `aws emr describe-cluster`. The usual reasons are auto-termination after the last step or after idle time, a failed step that was set to end the cluster, and a lost primary node, such as a Spot Instance that AWS took back.",
          "**What can you lose when a core node fails?** HDFS blocks. With fewer than four core nodes, EMR keeps only one copy of each block by default, so one lost node can lose data. Data in S3 isn't affected."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Putting core nodes on Spot Instances to save money. When AWS takes one back, its HDFS data can go with it.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>In EMR the primary node coordinates, core nodes run tasks and hold HDFS data, and task nodes only run tasks. Keep data that must last in S3.</li>\n            <li>Spark is lazy: transformations build a plan and actions run it. Wide steps such as <code>groupByKey</code>, <code>join</code>, and <code>repartition</code> shuffle data.</li>\n            <li>One very slow task means skew. \"Container killed by YARN\" means the executors need more memory or overhead, or the partitions are too big.</li>\n            <li>When a step fails, read its <code>stderr</code> log, then the YARN container logs. When a cluster ends by itself, read its state change reason.</li>\n          </ul>\n        </div>\n        <h3>EMR nodes and storage <span class=\"tier tier-more\">More important</span></h3>\n        <div data-diagram=\"bd-emr\"></div>\n        <ul>\n          <li><b>EMR nodes:</b> primary (coordinates the cluster), core (runs tasks and holds HDFS data), task (runs tasks only, so it is the safe place for Spot Instances). AWS suggests On-Demand primary and core nodes, and Spot task nodes for extra capacity.</li>\n          <li><b>Storage:</b> HDFS is on the cluster and is lost with it. EMRFS reads and writes S3. From EMR 7.10.0, S3A is the default S3 connector.</li>\n          <li><b>HDFS:</b> NameNode holds metadata, DataNodes hold blocks. EMR keeps fewer copies on small clusters, only one below four core nodes, so a single failed core node can lose HDFS data.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Explain the node types of an EMR cluster, and where the data should live.</b></p>\n          <p>An EMR cluster has three kinds of nodes. The primary node coordinates the cluster and runs the main services, such as the YARN ResourceManager and the HDFS NameNode. Core nodes run tasks and also store HDFS data. Task nodes only run tasks. Because task nodes hold no data, they are the safe place for Spot Instances: losing one only reruns its tasks, while removing core nodes can lose HDFS blocks. HDFS lives on the cluster's own disks and disappears with the cluster, and on small clusters EMR keeps only one copy of each block. So data that must last goes to S3, through EMRFS or the S3A connector, and HDFS holds only temporary data.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>primary node</b> (coordinates the cluster), <b>core node</b> (runs tasks and stores HDFS data), <b>task node</b> (runs tasks only, holds no data), <b>Spot Instance</b> (spare EC2 capacity at a lower price that AWS can take back), <b>EMRFS</b> and <b>S3A</b> (connectors that let Hadoop and Spark read and write S3), <b>transient cluster</b> (a cluster that ends after its steps).</p>\n        <h3>When an EMR step or cluster fails <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Step failed:</b> each step writes <code>controller</code>, <code>syslog</code>, <code>stderr</code> and <code>stdout</code> logs, and EMR copies them to the cluster's S3 log folder when logging is on. Read the step <code>stderr</code> first, then the YARN container logs of the executors.</li>\n          <li><b>Memory:</b> \"Container killed by YARN for exceeding memory limits\" or \"Exit code is 137\" (killed outright, usually for memory) = raise executor memory or overhead, or use more partitions. Exit code 143 = asked to stop (SIGTERM). <code>collect()</code> on large data = driver out of memory.</li>\n          <li><b>Slow, not failed:</b> one very slow task = data skew.</li>\n          <li><b>Cluster ended by itself:</b> auto-termination after the last step or after idle time, a failed step whose action on failure is to terminate the cluster, or a lost primary node, for example a reclaimed Spot Instance. The state change reason, in the console or in <code>aws emr describe-cluster</code>, says which.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A customer's Spark step on EMR failed. How do you troubleshoot it?</b></p>\n          <p>First I get the cluster ID, the step ID and the time it failed. The step's stderr log usually names the exception, and it is in the console or in the cluster's S3 log folder. If it points at the executors, I read the YARN container logs. Then I match the message to a cause. Container killed by YARN, or exit code 137, is memory: raise the overhead, use fewer cores per executor, or use more partitions. An error at collect is the driver. A fetch failure usually means an executor or node was lost earlier, so I look back for why. One task that runs far longer than the rest is skew. If the whole cluster ended, the state change reason tells me whether it was auto-termination, a step set to terminate the cluster on failure, or a lost primary node.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>step</b> (one unit of work sent to a cluster, such as a Spark job), <b>step logs</b> (<code>controller</code>, <code>syslog</code>, <code>stderr</code> and <code>stdout</code>), <b>container logs</b> (what each YARN container printed), <b>exit code 143</b> (the process was asked to stop, with SIGTERM), <b>action on failure</b> (what EMR does when a step fails: continue, cancel and wait, or terminate the cluster), <b>state change reason</b> (why a cluster or step changed state).</p>\n        \n        <p class=\"small muted\">Sources: <a href=\"https://docs.aws.amazon.com/emr/latest/ManagementGuide/emr-master-core-task-nodes.html\" target=\"_blank\" rel=\"noopener\">EMR node types</a>, <a href=\"https://spark.apache.org/docs/latest/rdd-programming-guide.html\" target=\"_blank\" rel=\"noopener\">Spark programming guide</a>, <a href=\"https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html\" target=\"_blank\" rel=\"noopener\">HDFS design</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>A job must go from 2,000 partitions to 100 before it writes. Which call does the least work?</summary><p class=\"ans\"><code>coalesce(100)</code>. It merges partitions without a full shuffle.</p></details>\n        <details><summary>Why is it risky to remove core nodes from a running cluster, but not task nodes?</summary><p class=\"ans\">Core nodes store HDFS blocks, so removing them can lose data. Task nodes store none.</p></details>\n        <details><summary>An EMR step failed. Where do you look first?</summary><p class=\"ans\">The step's <code>stderr</code> log, then the YARN container logs.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=bigdata&amp;count=all&amp;start=1\">Quiz me on big data (17 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"sup-bd\"></div>\n"
  },
  {
    "id": "sup-an",
    "title": "Analytics",
    "roles": [
      "support"
    ],
    "topics": [
      "analytics"
    ],
    "order": 9,
    "from": "aws-support-prep/cheatsheet.html#an",
    "sub": "Redshift, Athena, Glue, Kinesis, Firehose, and OpenSearch.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 4,
    "blocks": [
      {
        "h": "Short answer",
        "ask": "A Redshift query got slow. How do you troubleshoot it?",
        "p": "First I find out whether it is one query or all of them, and what changed. For one query, I read its plan with `EXPLAIN` and look for steps that move data between nodes, such as `DS_BCAST_INNER` or `DS_DIST_BOTH`: the distribution keys don't match the join. I check whether the table has many deleted rows or old statistics, and whether the query spills to disk. If every query is slow at certain hours, it is usually the queues.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "One query or all of them? And what changed?",
          "The plan: `DS_BCAST_INNER` or `DS_DIST_BOTH` means that rows move between nodes for a join.",
          "The table: `VACUUM` for many deleted rows, `ANALYZE` for old statistics.",
          "The disk: a cross join, a big intermediate result, or rows spread unevenly.",
          "All queries at certain hours: the queues (WLM). Query priorities, short query acceleration or concurrency scaling help."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**An Athena query does not show new data. What do you check?** The partitions. A new folder in S3 stays invisible until `MSCK REPAIR TABLE`, `ALTER TABLE ADD PARTITION` or a crawler registers it. With partition projection there is nothing to register, but the projected range must cover the new value.",
          "**An Athena query costs too much. What do you change?** On the usual engine, the bill follows the bytes that a query reads, not the rows it returns. So the query should filter on a partition column, and the data should be compressed Parquet or ORC, so that only the needed columns are read.",
          "**What is Kinesis, and how do producers, shards and consumers fit together?** Kinesis Data Streams takes in records all the time and keeps them for a while, 24 hours by default. Producers send each record with a partition key, and a hash of the key picks the shard. A shard takes up to 1 MB or 1,000 records per second. Consumers read the shards, each at its own pace.",
          "**Producers get `ProvisionedThroughputExceededException`. How do you find the cause?** I look at whether one shard throttles or all of them. One busy shard means that a few partition keys carry most of the records, so the key needs more distinct values. If all throttle, the stream is too small: add shards, or switch to on-demand mode.",
          "**What do green, yellow and red mean for an Elasticsearch or OpenSearch cluster?** Green: all shards are assigned. Yellow: at least one replica isn't assigned. Red: at least one primary isn't assigned. `GET _cluster/allocation/explain` says why."
        ],
        "tier": "more",
        "part": "followups"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>In Redshift the leader node plans and the compute nodes run the work in slices. Choose distribution keys that match your joins.</li>\n            <li>Athena bills by the data it scans. Partition the data and store it as Parquet to scan less. New partitions must be added to the catalog before queries see them.</li>\n            <li>In Kinesis, one busy partition key throttles one shard. A rising iterator age means the consumer is falling behind.</li>\n          </ul>\n        </div>\n        <div data-diagram=\"an-lake\"></div>\n        <h3>Redshift <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Redshift:</b> the leader node plans queries. Compute nodes store data in slices and run the steps.</li>\n          <li><b>Distribution styles:</b> KEY (same key on the same slice, good for joins), ALL (copy on every node, for slow-changing tables), EVEN (round-robin), AUTO.</li>\n          <li><b>Maintenance:</b> VACUUM reclaims deleted rows and re-sorts. ANALYZE refreshes statistics.</li>\n          <li><b>COPY errors:</b> <code>STL_LOAD_ERRORS</code> (main provisioned clusters only) or <code>SYS_LOAD_ERROR_DETAIL</code> (everywhere, including Serverless).</li>\n          <li><b>Disk full:</b> cross joins and large intermediate results, unvacuumed tables, skewed distribution.</li>\n          <li><b>Queues:</b> workload management (WLM) decides how many queries run at once and how much memory each gets. When short dashboard queries wait behind long loads, use query priorities, short query acceleration or concurrency scaling.</li>\n          <li><b>Spectrum:</b> queries S3 through external tables.</li>\n        </ul>\n        <div data-diagram=\"an-redshift\"></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A customer says a Redshift query got slow. How do you troubleshoot it?</b></p>\n          <p>First I find out whether it is one query or all of them, and what changed. For one query, I read its plan with EXPLAIN and look for steps that move data between nodes, such as DS_BCAST_INNER or DS_DIST_BOTH, which mean the distribution keys do not match the join. I check whether the table has many deleted rows or old statistics, which VACUUM and ANALYZE fix, and whether the query spills to disk. If every query is slow at certain hours, it is usually the queues: workload management decides how many queries run at once and how much memory each gets, so short dashboard queries can wait behind long loads. Then the fix is query priorities, short query acceleration or concurrency scaling.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>leader node</b> (plans queries and coordinates), <b>compute node</b> (stores data and runs the steps), <b>slice</b> (a share of a compute node that holds part of each table), <b>distribution style</b> (how rows are spread across slices: KEY, ALL, EVEN or AUTO), <b>sort key</b> (the order rows are stored in, so scans can skip blocks), <b>VACUUM</b> (reclaims deleted rows and re-sorts), <b>ANALYZE</b> (refreshes the statistics the planner uses), <b>WLM</b> (workload management: queues, concurrency and memory).</p>\n        <h3>Athena and Glue <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Athena:</b> on the default engine each query is billed by the data it scans, not by run time or rows returned. A Capacity Reservation or the DuckDB preview engine bills for compute instead. Partition and use Parquet to scan less. New partitions need <code>MSCK REPAIR TABLE</code>, <code>ALTER TABLE ADD PARTITION</code>, a crawler, or partition projection.</li>\n          <li><b>Athena errors:</b> <code>HIVE_PARTITION_SCHEMA_MISMATCH</code> = partition schema differs from table schema. Access Denied = check read access to the data, write access to the result location, and the KMS key.</li>\n          <li><b>Glue:</b> crawlers infer schema into the Data Catalog. Job bookmarks process only new data, but only if the script calls <code>job.commit()</code> and each source has a <code>transformation_ctx</code>. Driver out-of-memory usually comes from many small files or from collecting data to the driver.</li>\n          <li><b>Small files:</b> millions of tiny files slow Spark, Glue and Athena alike, because each file adds requests and the driver tracks every one. Write larger files, or combine them.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>An Athena query costs too much, or does not show new data. What do you check?</b></p>\n          <p>On the usual engine, Athena bills by the bytes each query scans, so the cost follows the data read, not the rows returned. I check that the query filters on a partition column, that the data is compressed Parquet or ORC so only the needed columns are read, and that it is not millions of tiny files. If new data is missing, I check the partitions: a new folder in S3 stays invisible until MSCK REPAIR TABLE, ALTER TABLE ADD PARTITION or a crawler registers it. With partition projection there is nothing to register, but the projected range must cover the new value. Access Denied usually means S3 read access to the data, write access to the result location, a KMS key, or a Lake Formation grant.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>Data Catalog</b> (the Glue catalog of tables that Athena, Redshift Spectrum and EMR share), <b>partition</b> (a folder for each value, such as a date), <b>partition projection</b> (Athena works out the partitions from table properties), <b>columnar format</b> (Parquet or ORC, which store each column apart so a query reads only the columns it needs), <b>crawler</b> (reads the data and writes table definitions to the catalog), <b>job bookmark</b> (Glue's record of what a job already processed).</p>\n        <h3>Kinesis and Firehose <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Kinesis capacity</b> (as of December 2026): each shard of a provisioned stream takes up to 1 MB or 1,000 records per second of writes and serves 2 MB per second of reads, shared by its ordinary consumers, so the stream's capacity is the sum of its shards. One record can hold up to 10 MiB, where older material says 1 MB; a shard takes the occasional record over 1 MB from its burst capacity. On-demand mode adds capacity for you. Records expire after the stream retention period, 24 hours unless raised (up to 365 days), whether or not anyone read them.</li>\n          <li><b>Kinesis symptoms:</b> throttling on one shard = skewed partition key. Throttling on every shard = too few shards. Rising iterator age = slow consumer.</li>\n          <li><b>Several readers:</b> ordinary consumers share the 2 MB per second of each shard. With enhanced fan-out, each registered consumer gets its own 2 MB per second per shard.</li>\n          <li><b>Firehose</b> buffers by size and by time before delivery.</li>\n        </ul>\n        <div data-diagram=\"an-kinesis\"></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Producers get ProvisionedThroughputExceededException from Kinesis. How do you troubleshoot it?</b></p>\n          <p>Each shard of a provisioned stream accepts up to 1 MB or 1,000 records per second of writes, and a hash of the partition key picks the shard. So first I find out whether one shard throttles or all of them, with the shard-level metrics. If one shard is hot while the stream as a whole has room, the partition key is the problem: one key, or a few, carry most of the records, and splitting shards cannot help a single key. The fix is a key with more distinct values, or a suffix on the busy key. If every shard throttles, the stream is too small: add shards or switch to on-demand mode. On the reading side, a rising iterator age means consumers fall behind, and records older than the retention period, 24 hours by default, are gone.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>shard</b> (a unit of capacity in a stream), <b>partition key</b> (the value whose hash picks the shard), <b>iterator age</b> (how far a consumer is behind the newest record), <b>retention period</b> (how long the stream keeps records: 24 hours by default, up to 365 days), <b>enhanced fan-out</b> (each registered consumer gets its own read capacity), <b>on-demand mode</b> (Kinesis manages the shards for you), <b>buffer</b> (Firehose collects records until a size or time limit, then delivers them).</p>\n        <h3>OpenSearch <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>Health:</b> green all shards assigned, yellow a replica unassigned, red a primary unassigned. While a domain is red, automated snapshots fail. <code>GET _cluster/allocation/explain</code> says why a shard is not assigned, and <code>GET _cat/indices?v</code> shows which index is red.</li>\n          <li><b>JVM memory pressure:</b> keep it under 80%. Over 92% for 30 minutes, OpenSearch Service blocks writes with <code>ClusterBlockException</code> until it is back to 88% or lower for five minutes. Too many shards, heavy aggregations and aggregations on text fields are common causes.</li>\n          <li><b>Disk:</b> when a node has less free storage than 20% or 20 GiB, whichever is smaller, writes can start to fail. Watch <code>FreeStorageSpace</code>.</li>\n        </ul>\n        <h3>Leave these <span class=\"tier tier-skip\">Can skip</span></h3>\n        <ul>\n          <li>Redshift node type names and sizes, the exact buffer limits of Firehose, and the list of Athena engine versions.</li>\n        </ul>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>\"Data sent to Firehose is late, so something is broken.\" Firehose waits until its buffer reaches a size or a time limit before it delivers, so a delay can be normal.</p>\n        </div>\n        <p class=\"small muted\">Sources: <a href=\"https://docs.aws.amazon.com/redshift/latest/dg/c_choosing_dist_sort.html\" target=\"_blank\" rel=\"noopener\">Redshift distribution</a>, <a href=\"https://docs.aws.amazon.com/athena/latest/ug/performance-tuning-data-optimization-techniques.html\" target=\"_blank\" rel=\"noopener\">Athena performance</a>, <a href=\"https://docs.aws.amazon.com/glue/latest/dg/monitor-continuations.html\" target=\"_blank\" rel=\"noopener\">Glue bookmarks</a>, <a href=\"https://docs.aws.amazon.com/streams/latest/dev/service-sizes-and-limits.html\" target=\"_blank\" rel=\"noopener\">Kinesis limits</a>, <a href=\"https://docs.aws.amazon.com/opensearch-service/latest/developerguide/handling-errors.html\" target=\"_blank\" rel=\"noopener\">OpenSearch troubleshooting</a>.</p>\n      </div>\n\n      <div class=\"card\">\n        <h3>More to know <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Kinesis, more numbers.</b> A shard also takes at most 5 read calls per second, shared by its ordinary consumers. On-demand mode starts at 4 MB per second of writes and does not help one busy key. <code>GetRecords.IteratorAgeMilliseconds</code> at 0 means caught up. Past half of the retention period, records may expire unread.</li>\n          <li>Athena counts the bytes before it decompresses them, so compression cuts the bill too.</li>\n          <li>Give a Glue crawler one Include path for each table. Otherwise similar folders become partitions of one table.</li>\n        </ul>\n      </div>\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>New partition folders were added in S3, and an Athena query returns no rows for them. Name two fixes.</summary><p class=\"ans\">Any two of: <code>MSCK REPAIR TABLE</code>, <code>ALTER TABLE ADD PARTITION</code>, a Glue crawler run, or partition projection.</p></details>\n        <details><summary>Where do you find why a Redshift <code>COPY</code> failed?</summary><p class=\"ans\"><code>STL_LOAD_ERRORS</code> on provisioned clusters, or <code>SYS_LOAD_ERROR_DETAIL</code> everywhere, including Serverless.</p></details>\n        <details><summary>What do green, yellow, and red mean for an OpenSearch domain?</summary><p class=\"ans\">Green: all shards are assigned. Yellow: at least one replica shard is unassigned. Red: at least one primary shard is unassigned.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=analytics&amp;count=all&amp;start=1\">Quiz me on analytics (30 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"sup-an\"></div>\n"
  },
  {
    "id": "sup-ml",
    "title": "AI and machine learning",
    "roles": [
      "support"
    ],
    "topics": [
      "aiml",
      "llm"
    ],
    "order": 10,
    "from": "aws-support-prep/cheatsheet.html#ml",
    "sub": "Model quality, SageMaker AI, Amazon Bedrock, and RAG.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 4,
    "check": [
      {
        "q": "A fraud model must catch as many fraud cases as possible, even with more false alarms. Which metric should it favor?",
        "a": "Recall: TP / (TP + FN), the share of real fraud that is caught."
      },
      {
        "q": "When does RAG fit better than fine-tuning?",
        "a": "When answers must follow facts that change, such as policy documents updated every week. Fine-tuning changes how a model behaves, not the facts it can look up."
      },
      {
        "q": "The IAM policy allows `bedrock:InvokeModel`, but calls to one third-party model return `AccessDeniedException`. What do you check next?",
        "a": "A service control policy (SCP) or permissions boundary that blocks the model, and whether the first-use AWS Marketplace subscription succeeded, which needs `aws-marketplace` permissions."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "What is the difference between supervised and unsupervised learning?",
        "p": "In supervised learning, the examples come with the right answer, and the model learns to predict it: a group, such as spam or not, or a number, such as next week's sales. I check it on examples that it hasn't seen. In unsupervised learning, there is no right answer. The model looks for structure by itself, such as groups of similar customers. That is harder to check, because nobody knows the right groups.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Supervised: the examples have labels. It predicts a group or a number.",
          "Unsupervised: no labels. It finds groups, or turns many columns into a few.",
          "The check: on examples that the model hasn't seen.",
          "Unsupervised is harder to check: nobody knows the right groups."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Which machine learning algorithms do you know, and when do you use them?** For a number I start with linear regression, and for a group with logistic regression, because I can explain both. On tables, boosted trees such as XGBoost are often better. Without labels, k-means finds groups, and PCA turns many columns into a few. For text and images I start from a model that is already trained.",
          "**A model does well in training but badly on new data. What is going on?** The first suspect is overfitting: the model learned the training data too closely, noise included. The sign is a high training score and a much lower validation score. I would try more data, regularization, early stopping or a simpler model. I would also check that the metric fits the data.",
          "**What does underfitting look like?** The score is low on both the training data and the validation data.",
          "**A SageMaker training job failed. Where do you look first?** `FailureReason` from `DescribeTrainingJob`, then the job's CloudWatch log group. The container's own output, such as a Python traceback, is there.",
          "**Bedrock returns 429 or 503. What is the difference?** 429 means the account went over its quota, so back off with jitter. 503 means Bedrock is short of capacity, so retry or use cross-Region inference.",
          "**Which SageMaker inference option fits which traffic?** Real-time for low latency, serverless for occasional traffic, asynchronous for large or slow requests, and batch transform for whole data sets.",
          "**A SageMaker endpoint fails its health check. Why?** The container crashed at start, listens on the wrong port or loads its model too slowly. It must answer `GET /ping` with 200. The endpoint log group shows the cause."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "Thinking that supervised means that a person watches. It means that each example comes with the right answer.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The model is 99% accurate, so it is good.\" If 1% of rows are positive, a model that always says \"negative\" scores 99% and catches nothing.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"Bedrock returned a 400 ValidationException, so retry.\" The request itself is wrong, such as a bad parameter or input longer than the context window. Retrying never helps, so fix the request.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"I can read the bucket, so the training job can too.\" The job reads S3 with its execution role, the IAM role that SageMaker uses, not with the identity that started it.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Overfitting: great on the training data, worse on the validation data. Precision asks how many alarms were real. Recall asks how many real cases were caught.</li>\n            <li>Choose the SageMaker inference option by traffic: real-time for low latency, serverless for occasional traffic, asynchronous for large or slow requests, batch transform for whole data sets.</li>\n            <li>Bedrock errors tell you what to do: 429 back off, 503 retry, 403 fix permissions, 400 fix the request and do not retry.</li>\n          </ul>\n        </div>\n        <h3>Model basics: fit, metrics and data splits <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Overfitting:</b> high training score, low validation score. <b>Underfitting:</b> low on both.</li>\n          <li><b>Precision</b> = TP / (TP + FP). <b>Recall</b> = TP / (TP + FN). Accuracy misleads on imbalanced classes.</li>\n          <li><b>Data splits:</b> train to fit, validation to tune, test for one final check.</li>\n          <li><b>Learning rate:</b> too high makes loss oscillate or diverge. Too low makes training slow.</li>\n          <li><b>Classification or regression:</b> classification predicts a category, such as spam or not spam. Regression predicts a number, such as next week's ticket count, and is judged by how far its predictions miss, for example with mean squared error.</li>\n        </ul>\n        <div data-diagram=\"ml-confusion\"></div>\n        <div data-diagram=\"ml-fit\"></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A model does well in training but badly on new data. How do you explain what is going on?</b></p>\n          <p>The first suspect is overfitting: the model learned the training data too closely, noise included, so it does not generalize. The sign is a high training score and a much lower validation score. The fixes are more data, regularization, early stopping or a simpler model. The second check is the metric. On imbalanced data, accuracy misleads: if 1% of cases are fraud, a model that always says no fraud is 99% accurate and useless. So I look at precision, the share of alarms that were real, and recall, the share of real cases that were caught, and favor the one whose errors cost more. The third check is the data splits: tune on the validation set and keep the test set for one final check, or its score stops being honest.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>overfitting</b> (good on training data, poor on new data), <b>underfitting</b> (poor on both), <b>precision</b> (TP / (TP + FP): how many alarms were real), <b>recall</b> (TP / (TP + FN): how many real cases were caught), <b>validation set</b> (data for tuning choices), <b>test set</b> (data kept for one final check), <b>learning rate</b> (the size of each weight update).</p>\n        <h3>SageMaker: inference options and failures <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>SageMaker inference options:</b> real-time endpoint (low latency), serverless (intermittent traffic), asynchronous (large payloads, long processing), batch transform (whole data sets, no endpoint).</li>\n          <li><b>SageMaker logs:</b> CloudWatch log groups <code>/aws/sagemaker/TrainingJobs</code> and <code>/aws/sagemaker/Endpoints/name</code>.</li>\n          <li><b>SageMaker failures:</b> AccessDenied on S3 = execution role or KMS key. ResourceLimitExceeded = service quota for that instance type and use. Endpoint health check failure = the container crashed at start, listens on the wrong port, or loads its model too slowly: read the endpoint log group.</li>\n          <li><b>First check:</b> for a failed training job, read <code>FailureReason</code> from <code>DescribeTrainingJob</code>, then the job's log group. The job reads S3 with its execution role, not with the identity that started it.</li>\n          <li><b>Endpoint under load:</b> when its instances are saturated, add instances with auto scaling on the endpoint variant, usually a target tracking policy on invocations per instance.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A SageMaker training job or endpoint failed. How do you troubleshoot it?</b></p>\n          <p>I start with what the service recorded. For a training job, DescribeTrainingJob gives the FailureReason, and the container's own output, such as a Python traceback, is in the CloudWatch log group for training jobs. AccessDenied on S3 means the execution role, not the person who started the job, cannot read the bucket or use the KMS key. ResourceLimitExceeded means an account quota for that instance type and use, such as endpoints, so the customer requests an increase or frees instances. For an endpoint that fails its health check, the container must answer GET /ping with 200, so it crashed at start, listened on the wrong port or loaded its model too slowly. The endpoint's log group shows which. Last, I check that the inference option fits the traffic.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>execution role</b> (the IAM role SageMaker uses to read data and write output), <b>real-time endpoint</b> (always on, low latency), <b>serverless inference</b> (for occasional traffic, no instances to manage), <b>asynchronous inference</b> (queues large or slow requests), <b>batch transform</b> (predictions for a whole data set, no endpoint), <b>FailureReason</b> (the short cause recorded on a failed job), <b>ResourceLimitExceeded</b> (an account quota was reached).</p>\n        <h3>Bedrock: errors and model access <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Bedrock errors:</b> ThrottlingException 429 (account quota: back off with jitter, request a quota increase, Provisioned Throughput or Reserved Tier). ServiceUnavailable 503 (capacity, not your quota: retry, or use cross-Region inference). AccessDeniedException 403 (IAM permission, SCP, or model access not set up). ValidationException 400 (wrong request: fix it, do not retry).</li>\n          <li><b>Model access</b> (as of December 2026): in commercial Regions, most models are enabled on first use. The first call to a third-party model needs AWS Marketplace permissions and a valid payment method, and an IAM policy or SCP that denies the model still blocks it. Anthropic models older than Claude Opus 4.7 also need a one-time use case form.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Calls to Amazon Bedrock fail. How do you read the error?</b></p>\n          <p>The status code tells me who has to act. A 429 ThrottlingException means the account went over a quota for that model, such as tokens per minute, so the client backs off with jitter, and if the load is steady the customer asks for a higher quota or buys Provisioned Throughput or the Reserved Tier. A 503 ServiceUnavailableException means Bedrock is short of capacity, not that the quota is used up, so retry, or use cross-Region inference. A 403 AccessDeniedException is a permission: the IAM policy, an SCP or permissions boundary, or a failed AWS Marketplace subscription on first use of a third-party model. A 400 ValidationException is the request itself, such as a wrong parameter or input longer than the context window, so retrying never helps. Fix the request instead.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>quota</b> (a limit per account and model, such as tokens per minute), <b>cross-Region inference</b> (sends requests to other Regions with spare capacity), <b>Provisioned Throughput</b> (model capacity bought in advance), <b>exponential backoff with jitter</b> (waits that grow after each retry, with randomness so clients do not retry together), <b>context window</b> (the most tokens one request can hold), <b>SCP</b> (service control policy: an organization rule that limits what accounts may do).</p>\n        <h3>RAG, fine-tuning and terms <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>RAG or fine-tuning:</b> RAG adds retrieved documents to the prompt and suits facts that change. Fine-tuning changes model behavior.</li>\n          <li><b>Terms:</b> embedding (vector for meaning), token (unit of text), context window (maximum tokens per request), temperature (randomness), top-p (sampling cutoff), hallucination (unsupported output), guardrails (content and grounding filters).</li>\n        </ul>\n        <div data-diagram=\"ml-rag\"></div>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>99% accuracy can be worthless. If 1% of rows are positive, a model that always says \"negative\" scores 99% and catches nothing.</p>\n        </div>\n        <p class=\"small muted\">Sources: <a href=\"https://docs.aws.amazon.com/sagemaker/latest/dg/deploy-model.html\" target=\"_blank\" rel=\"noopener\">SageMaker deployment options</a>, <a href=\"https://docs.aws.amazon.com/sagemaker/latest/dg/logging-cloudwatch.html\" target=\"_blank\" rel=\"noopener\">SageMaker logs</a>, <a href=\"https://docs.aws.amazon.com/bedrock/latest/userguide/troubleshooting-api-error-codes.html\" target=\"_blank\" rel=\"noopener\">Bedrock error codes</a>, <a href=\"https://docs.aws.amazon.com/bedrock/latest/userguide/knowledge-base.html\" target=\"_blank\" rel=\"noopener\">Bedrock Knowledge Bases</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>A fraud model must catch as many fraud cases as possible, even with more false alarms. Which metric should it favor?</summary><p class=\"ans\">Recall: TP / (TP + FN), the share of real fraud that is caught.</p></details>\n        <details><summary>When does RAG fit better than fine-tuning?</summary><p class=\"ans\">When answers must follow facts that change, such as policy documents updated every week. Fine-tuning changes how a model behaves, not the facts it can look up.</p></details>\n        <details><summary>The IAM policy allows <code>bedrock:InvokeModel</code>, but calls to one third-party model return <code>AccessDeniedException</code>. What do you check next?</summary><p class=\"ans\">A service control policy (SCP) or permissions boundary that blocks the model, and whether the first-use AWS Marketplace subscription succeeded, which needs <code>aws-marketplace</code> permissions.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=aiml&amp;count=all&amp;start=1\">Quiz me on AI and ML (25 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"sup-ml\"></div>\n"
  },
  {
    "id": "sup-core",
    "title": "AWS basics: who may do what, server checks and storage",
    "roles": [
      "support"
    ],
    "topics": [
      "aws-core",
      "cloud"
    ],
    "order": 12,
    "from": "aws-support-prep/cheatsheet.html#core",
    "sub": "How AWS allows or denies a call, what a status check tells you, and what happens to disks and files.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": [
      {
        "title": "IAM policy types",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies.html"
      },
      {
        "title": "cross-account evaluation",
        "url": "https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic-cross-account.html"
      },
      {
        "title": "KMS key policies",
        "url": "https://docs.aws.amazon.com/kms/latest/developerguide/key-policies.html"
      }
    ],
    "check": [
      {
        "q": "What makes a subnet public?",
        "a": "Its route table sends 0.0.0.0/0 to an internet gateway."
      },
      {
        "q": "An Application Load Balancer returns 503 to every request. What do you check first?",
        "a": "Whether its target group has any registered targets."
      },
      {
        "q": "What is the difference between RTO and RPO?",
        "a": "RTO is the longest acceptable time before service is restored. RPO is the most data you can afford to lose, measured in time."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How does AWS decide if a call is allowed? What is the difference between an explicit and an implicit deny?",
        "p": "Everything is denied until a policy allows it. That is an implicit deny, and an allow fixes it. A Deny statement that matches is an explicit deny. It always wins, so only a change to that statement helps. An allow in the role's own policy is not always enough: a service control policy of the organization, a permissions boundary or a session policy must allow the action too.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "Everything starts denied, and a call needs an allow from a policy.",
          "A Deny statement that matches beats every allow.",
          "Service control policies, resource control policies, permissions boundaries and session policies only limit. They never allow anything.",
          "For a call to another account, both sides must allow it: the caller's policy and the policy of the resource.",
          "For encrypted data, the caller also needs permission to use the KMS key."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**A customer gets AccessDenied. What do you do first?** Run `aws sts get-caller-identity` to see whose credentials are in use. Then read the whole message, because many services say which policy denied the call.",
          "**An EC2 status check failed. What does it tell you?** A system check failure is on the AWS side, so stop and start to move hosts. An instance check failure is inside the guest operating system.",
          "**How do you tell a 502 from a 504 behind a load balancer?** 502 means the target gave a bad answer or closed the connection. 504 means it didn't answer within the idle timeout, 60 seconds by default, or never accepted the connection.",
          "**CloudFront shows old content after an S3 upload. Why?** S3 is strongly consistent, so the old copy comes from the CloudFront cache. Invalidate it or use versioned file names."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"A peers with B and B peers with C, so A can reach C.\" It cannot. VPC peering is not transitive.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"A reboot fixes a failed system status check.\" A reboot keeps the instance on the same host. Stop and start moves an EBS-backed instance to a new one, but data on instance store is lost.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The role's policy allows it, so the call must work.\" Another layer can still block it: an organization's service control policy (SCP), a permissions boundary or a session policy must allow the action too.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "More to know",
        "ul": [
          "**Resource control policies (RCPs)** of the organization limit who can use the resources in its accounts.",
          "**One account or two.** Inside one account, an allow on one side is usually enough: in the policy of the caller or in the policy of the resource. Across accounts it takes both.",
          "**Who may use a KMS key?** The key policy decides. It allows the caller directly, or it lets IAM policies allow it. A grant can allow it too."
        ],
        "tier": "more"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n          <ul>\n            <li>Security groups are stateful and allow-only, on each network interface. Network ACLs are stateless, at the subnet edge, with allow and deny rules.</li>\n            <li>In IAM, an explicit deny always wins. Without an explicit allow, the answer is deny.</li>\n            <li>A failed <b>system</b> status check is on the AWS side: stop and start to move hosts. A failed <b>instance</b> status check is inside the guest operating system.</li>\n            <li>A load balancer 502 is a bad answer from the target, 503 means no registered targets, and 504 a target that was too slow or could not be reached. S3 is strongly consistent, so old content comes from a cache such as CloudFront.</li>\n          </ul>\n        </div>\n        \n        <h3>Permissions: IAM, temporary credentials and S3 403 <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>IAM evaluation:</b> an explicit deny wins, and only changing that deny fixes it. With no allow, the result is an <b>implicit deny</b>, fixed by adding an allow. S3 errors say which: \"with an explicit deny in\" a policy, or \"because no identity-based policy allows\" the action.</li>\n          <li><b>Limits on top:</b> an allow in a role's own policy is not enough when another layer applies. A service control policy (SCP) of the organization, a permissions boundary or a session policy must allow the action too.</li>\n          <li><b>Temporary credentials:</b> a role gives credentials from AWS STS that run out, after one hour by default and at most after the role's maximum session duration (1 to 12 hours). A role assumed with another role's credentials (role chaining) lasts at most one hour. A call with credentials that ran out fails with <code>ExpiredToken</code>. <code>aws sts get-caller-identity</code> needs no permissions and shows whose credentials are in use, so run it first.</li>\n        </ul>\n        <div data-diagram=\"aws-iam\"></div>\n        <ul>\n          <li><b>S3 403 causes:</b> missing IAM or bucket permission, explicit deny, Block Public Access, KMS key permission, object ownership, VPC endpoint policy, organization SCP.</li>\n        </ul>\n        \n        <p class=\"small\"><b>Key terms:</b> <b>explicit deny</b> (a Deny statement that matches, which always wins), <b>implicit deny</b> (no statement allows it, so the answer is no), <b>SCP</b> (service control policy: an organization limit on its accounts), <b>permissions boundary</b> (the most that a user's or role's own policies can allow), <b>session policy</b> (a limit passed when a role is assumed), <b>STS</b> (Security Token Service, which gives temporary credentials), <b>role chaining</b> (assuming a role with another role's credentials).</p>\n        <h3>EC2 and EBS: status checks and disks <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>EC2 status checks:</b> system check failure = AWS host or network (stop and start to move hosts). Instance check failure = guest operating system (boot, file system, memory, kernel, network configuration). An attached EBS check fails when a volume cannot complete I/O (its metric exists only on Nitro instances): wait for AWS, replace the volume, or stop and start the instance. Two more types exist: opt-in application checks over HTTP or HTTPS, and performance checks on some GPU instance types.</li>\n          <li><b>Instance store</b> data survives a reboot but is lost on stop, so copy it to EBS or S3 before a stop and start. A <b>gp2</b> volume that slows down after busy hours has spent its burst credits (<code>BurstBalance</code> at 0); gp3 has no credits.</li>\n        </ul>\n        \n        <p class=\"small\"><b>Key terms:</b> <b>system status check</b> (the AWS host and network), <b>instance status check</b> (the guest operating system), <b>attached EBS status check</b> (whether the instance's EBS volumes can do I/O), <b>instance store</b> (disks on the host, lost when the instance stops), <b>EBS</b> (network block storage that keeps its data when the instance stops), <b>burst credits</b> (gp2's allowance for short bursts above its base speed, shown by <code>BurstBalance</code>).</p>\n        <h3>Errors customers bring: S3 and Lambda <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          \n          <li><b>S3:</b> strong read-after-write consistency, so old content through CloudFront comes from the edge cache: invalidate it or use versioned file names. Durability does not undo a customer's own delete; only versioning turned on beforehand, or a backup, does.</li>\n          <li><b>Lambda:</b> work longer than the maximum timeout cannot get more time from a quota request; run it as an ECS task or AWS Batch job, started by Step Functions. In a VPC it needs a NAT gateway to reach the internet.</li>\n        </ul>\n        \n        <p class=\"small\"><b>Key terms:</b> <b>target group</b> (the servers a load balancer sends requests to), <b>idle timeout</b> (how long a connection may sit unused, 60 seconds by default), <b>keep-alive</b> (reusing one connection for many requests), <b><code>HTTPCode_ELB_5XX_Count</code></b> and <b><code>HTTPCode_Target_5XX_Count</code></b> (errors made by the load balancer itself, or passed on from the targets), <b>strong consistency</b> (a read right after a write sees the write), <b>invalidation</b> (telling CloudFront to drop its cached copies).</p>\n        <h3>Worth knowing <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>CloudTrail</b> records API calls (who, what, when). <b>CloudWatch</b> holds metrics, logs, and alarms.</li>\n          <li><b>RTO</b> is the maximum time to restore service. <b>RPO</b> is the maximum data loss measured in time.</li>\n          <li><b>Disaster recovery, cheapest to fastest:</b> backup and restore, pilot light, warm standby, multi-site active-active.</li>\n          <li><b>Throttling:</b> retry with exponential backoff and jitter.</li>\n          <li><b>S3 storage classes:</b> Standard-IA and One Zone-IA bill at least 30 days and at least 128 KB for each object. Glacier Instant Retrieval and Glacier Flexible Retrieval bill at least 90 days, and Glacier Deep Archive at least 180, so a bill can be higher than the stored data suggests. Intelligent-Tiering has no minimum storage time. One Zone classes keep the data in one Availability Zone.</li>\n          <li><b>EBS volumes</b> live in one Availability Zone, unless they were created as a Multi-AZ volume (gp3 or io2). That keeps a synchronous copy in a second zone, but the failover is a manual call, not automatic.</li>\n        </ul>\n        <h3>Leave these <span class=\"tier tier-skip\">Can skip</span></h3>\n        <ul>\n          <li>The IOPS and throughput limits of each EBS volume type, the retrieval times and prices of each storage class, and which 5 addresses a subnet reserves.</li>\n        </ul>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>VPC peering is not transitive. If A peers with B and B peers with C, A still cannot reach C through B.</p>\n        </div>\n        <p class=\"small muted\">Sources: <a href=\"https://docs.aws.amazon.com/vpc/latest/userguide/infrastructure-security.html\" target=\"_blank\" rel=\"noopener\">VPC security</a>, <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/reference_policies_evaluation-logic.html\" target=\"_blank\" rel=\"noopener\">IAM policy evaluation</a>, <a href=\"https://docs.aws.amazon.com/IAM/latest/UserGuide/access_policies_boundaries.html\" target=\"_blank\" rel=\"noopener\">permissions boundaries</a>, <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/troubleshoot-403-errors.html\" target=\"_blank\" rel=\"noopener\">S3 403 errors</a>, <a href=\"https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/monitoring-system-instance-status-check.html\" target=\"_blank\" rel=\"noopener\">EC2 status checks</a>, <a href=\"https://docs.aws.amazon.com/elasticloadbalancing/latest/application/load-balancer-troubleshooting.html\" target=\"_blank\" rel=\"noopener\">ALB troubleshooting</a>, <a href=\"https://docs.aws.amazon.com/STS/latest/APIReference/API_AssumeRole.html\" target=\"_blank\" rel=\"noopener\">STS AssumeRole</a>, <a href=\"https://docs.aws.amazon.com/AmazonS3/latest/userguide/storage-class-intro.html\" target=\"_blank\" rel=\"noopener\">S3 storage classes</a>, <a href=\"https://docs.aws.amazon.com/ebs/latest/userguide/ebs-multi-az-volumes.html\" target=\"_blank\" rel=\"noopener\">EBS Multi-AZ volumes</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>What makes a subnet public?</summary><p class=\"ans\">Its route table sends 0.0.0.0/0 to an internet gateway.</p></details>\n        <details><summary>An Application Load Balancer returns 503 to every request. What do you check first?</summary><p class=\"ans\">Whether its target group has any registered targets.</p></details>\n        <details><summary>What is the difference between RTO and RPO?</summary><p class=\"ans\">RTO is the longest acceptable time before service is restored. RPO is the most data you can afford to lose, measured in time.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=aws-core&amp;count=all&amp;start=1\">Quiz me on AWS core (27 questions) <span class=\"arrow\" aria-hidden=\"true\">→</span></a></div>\n      </div>\n      <div class=\"card learn\" data-media=\"sup-core\"></div>\n"
  },
  {
    "id": "sup-spark",
    "title": "Spark: how a job runs and why it fails",
    "roles": [
      "support"
    ],
    "topics": [
      "spark"
    ],
    "order": 1,
    "from": "support-interview:sup-spark",
    "sub": "Jobs, stages, shuffles, skew, memory, and how to read the Spark UI.",
    "when": "About 60 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 8,
    "check": [
      {
        "q": "A customer says, \"My Spark job was fast last week and is slow today.\" What do you ask first?",
        "a": "What changed: data size, code, cluster or Spark version. Then which stage is slow in the UI, and whether one task or all tasks in it are slow."
      },
      {
        "q": "In a join, one task reads 100 times more than the median. Name three fixes.",
        "a": "Let AQE split the skewed partition, broadcast the other table if it is small, or salt the key."
      },
      {
        "q": "Why can a job that reads and writes only S3 run out of disk?",
        "a": "Shuffle and spill files go to the local disks of the nodes."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "Walk me through what happens when a Spark job runs.",
        "p": "My code runs in the driver, which plans the work and gives tasks to executors, the processes that run them. Steps such as `filter` and `join` only add to a plan, and nothing runs until an action such as `count` or a write. The action starts a job, and every shuffle, where rows move between machines, splits that job into stages. Each stage runs one task for each partition, a slice of the data.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "The driver runs the main program, plans the work and hands out tasks to the executors.",
          "Transformations are lazy, so nothing runs until an action such as `count` or a write.",
          "A shuffle ends one stage and starts the next.",
          "Each stage runs one task for each partition, and an executor runs one task per core by default.",
          "The cluster manager, YARN or Kubernetes, only gives out machines and memory."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**What is a shuffle, and why is it expensive?** It moves rows so that equal keys end up together. Every row is written to local disk, sent over the network and read again.",
          "**How many tasks can run at once?** Executors times cores per executor. 10 executors with 4 cores run 40 tasks at once, so 320 partitions need at least 8 rounds.",
          "**How do you find out why a job is slow?** Find the slowest stage in the Spark UI. Then compare its slowest task with the median, first by time and then by data read.",
          "**YARN killed a container for exceeding memory limits. What do you do?** The heap plus the memory outside it went over the limit. Raise `spark.executor.memoryOverhead` first, then use fewer cores per executor.",
          "**The job has ended. Where is the Spark UI?** The live UI ends with the application. Use the history server, which rebuilds it from event logs."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The job is slow, so add executors.\" That helps only if more tasks are waiting than there are cores. With one skewed task, or one gzip file, the new executors sit idle.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"One task is slow, so use more partitions.\" If the cause is skew, where one key has most of the rows, more partitions do not help. Equal keys still go to the same partition.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The cause is: Task 17 failed 4 times.\" That line is not the cause. Read the \"most recent failure\" text after it.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "More to know",
        "p": "Why a Python UDF is slow: Spark calls the function one row at a time. A pandas UDF gets a whole batch at once. Since Spark 4.2 both use Arrow to move the data.",
        "tier": "more"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n        <ul>\n          <li>An <b>action</b> such as <code>count</code> or a write starts a <b>job</b>. Shuffles split the job into <b>stages</b>. Each stage runs one <b>task</b> for each partition.</li>\n          <li>Many slow Spark jobs come down to one of three things: too much data is shuffled, one partition is far larger than the rest (skew), or each task has too much data for its memory.</li>\n          <li>Find the slow stage in the Spark UI. Then compare the slowest task with the median, first by time and then by data read.</li>\n        </ul>\n        </div>\n        <div data-diagram=\"bd-spark\"></div>\n        <h3>How a job runs <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Driver:</b> runs your main program, plans the work and hands out tasks. <b>Executors:</b> run the tasks and hold cached data. <b>Cluster manager</b> (YARN, Kubernetes): only gives out machines and memory.</li>\n          <li><b>Lazy:</b> <code>filter</code>, <code>map</code> and <code>join</code> only record a plan. An action runs it. So an error often appears far below the line that caused it.</li>\n          <li><b>Tasks at once</b> = executors x cores per executor (with the default of 1 core per task). 10 executors with 4 cores run 40 tasks at once, so a stage with 320 partitions needs at least 8 rounds.</li>\n          <li><b>Deploy mode:</b> in client mode, the default, the driver runs where you submitted the job. In cluster mode it runs inside the cluster.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>Walk me through what happens when a Spark job runs.</b></p>\n          <p>My code runs in the driver. Transformations such as filter, map and join only add steps to a plan, so nothing runs until an action such as count or a write. Then the driver turns the plan into a job. Every shuffle, where rows must move between machines, ends one stage and starts the next. Each stage runs one task for each partition, and the executors run those tasks in parallel, one per core. YARN or Kubernetes only hands out the containers. So when a job is slow, I find the slow stage and compare its tasks. And because the plan is lazy, an error often shows up at the action, far below the line that caused it.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>driver</b> (the process that runs your program and plans the work), <b>executor</b> (a process on a worker node that runs tasks and keeps cached data), <b>job</b> (the work that one action starts), <b>stage</b> (the part of a job between two shuffles), <b>task</b> (the work on one partition in one stage), <b>partition</b> (one slice of the data), <b>deploy mode</b> (where the driver runs: client or cluster).</p>\n        <h3>Shuffles, partitions and files <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Narrow</b> steps (<code>filter</code>, <code>select</code>) stay inside a partition. <b>Wide</b> steps (<code>join</code>, <code>groupBy</code>, <code>repartition</code>) usually move rows between partitions. That move is the shuffle, and it uses local disk and network.</li>\n          <li>In <code>df.explain()</code>, a shuffle is a line that starts with <code>Exchange</code>.</li>\n          <li><b>After a DataFrame or SQL shuffle</b> there are 200 partitions by default (<code>spark.sql.shuffle.partitions</code>). Adaptive query execution (AQE), on by default since Spark 3.2.0, merges small ones while the query runs.</li>\n          <li><b><code>coalesce</code></b> lowers the number of partitions without a shuffle, but <code>coalesce(1)</code> also squeezes the steps since the last shuffle into one task. <b><code>repartition</code></b> always shuffles.</li>\n          <li><b>Plain gzip files cannot be split</b>, so one task reads the whole file. Parquet can be split, and it lets Spark skip columns and blocks.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>What is a shuffle, and why does it matter?</b></p>\n          <p>A shuffle moves rows between partitions so that rows with the same key end up together. A join, a groupBy or a repartition usually needs one. A filter or a select does not. It is the expensive part of most jobs: every row is written to local disk, sent over the network and read again, and it splits the job into stages. In a plan it shows as an Exchange. After a DataFrame shuffle there are 200 partitions unless you change spark.sql.shuffle.partitions, and adaptive query execution merges small ones while the query runs. To make a job cheaper, I filter rows and drop columns before the shuffle, broadcast a small table, and write files of a sensible size.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>narrow transformation</b> (works inside one partition, such as <code>filter</code>), <b>wide transformation</b> (needs rows from other partitions, such as <code>join</code>), <b>Exchange</b> (the name of a shuffle in a plan), <b>AQE</b> (adaptive query execution: Spark changes the plan while it runs, using the real sizes), <b>spill</b> (data written to local disk because it did not fit in memory), <b>splittable</b> (a file that several tasks can read in parts).</p>\n        \n        <h3>Memory errors: three that look alike <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table>\n          <tr><th>What you see</th><th>What is full</th><th>First step</th></tr>\n          <tr><td><code>OutOfMemoryError</code> on the <b>driver</b>, or \"bigger than spark.driver.maxResultSize\"</td><td>The driver: <code>collect()</code>, <code>toPandas()</code>, or a huge number of small files</td><td>Write the result to storage, or combine the small files</td></tr>\n          <tr><td><code>OutOfMemoryError: Java heap space</code> on an <b>executor</b></td><td>The heap of one executor: a task has too much data</td><td>More partitions, or fix the skew</td></tr>\n          <tr><td>\"Container killed by YARN for exceeding memory limits\", or exit code 137</td><td>The whole container: heap plus everything outside it, such as Python workers</td><td>Raise <code>spark.executor.memoryOverhead</code>, then use fewer cores per executor</td></tr>\n          <tr><td>\"No space left on device\"</td><td>The local disks: shuffle and spill files</td><td>More disk, more partitions, or less data to shuffle</td></tr>\n        </table></div>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>A Spark job fails with a memory error. How do you tell which kind it is?</b></p>\n          <p>I read the exact message and which process it came from. \"Container killed by YARN for exceeding memory limits\", or exit code 137, means the whole executor process went over its container limit: the heap plus the memory outside it, where Python workers live. So I raise spark.executor.memoryOverhead first, then use fewer cores per executor or more partitions. \"Java heap space\" on an executor means one task had too much data for the heap, often a huge or skewed partition, so more partitions or a skew fix help. On the driver, something pulled too much data back, such as collect or toPandas, or the job tracks millions of small files. There I write the result to storage instead. \"No space left on device\" is the local disk, filled by shuffle and spill files.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>heap</b> (the memory of the Java process, set by <code>spark.executor.memory</code>), <b>memory overhead</b> (container memory outside the heap, for Python workers and native buffers), <b>container</b> (the slice of a node's memory and cores that YARN gives one process), <b>exit code 137</b> (the process was killed with signal 9, usually for memory), <b>maxResultSize</b> (the limit on data returned to the driver, 1 GB by default).</p>\n        <h3>Reading the Spark UI <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table>\n          <tr><th>What the stage page shows</th><th>What it means</th><th>Next step</th></tr>\n          <tr><td>One task is slow <b>and</b> read far more data</td><td>Skew</td><td>See the skew fixes in Spark: shuffles, skew, joins and AQE</td></tr>\n          <tr><td>One task is slow but read a normal amount</td><td>A slow node, garbage collection or slow fetches</td><td>Check the host in the Executors tab</td></tr>\n          <tr><td>All tasks are slow and spill to disk</td><td>Partitions are too large</td><td>Raise <code>spark.sql.shuffle.partitions</code></td></tr>\n          <tr><td>Only one task in the whole stage</td><td>One partition: a gzip file or <code>coalesce(1)</code></td><td>Change the file format, or use <code>repartition(1)</code></td></tr>\n          <tr><td>Fetch failures</td><td>The executor or node that held shuffle data is gone</td><td>Look back in the log for why it was lost</td></tr>\n        </table></div>\n        <ul>\n          <li>The live UI is on the driver, usually port 4040, and ends with the application. After that, use the history server, which needs event logs.</li>\n          <li>\"Task 17 failed 4 times\" is not the cause. Read the \"most recent failure\" text after it.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How do you use the Spark UI to find out why a job is slow?</b></p>\n          <p>I start on the Jobs or SQL tab and find the stage that took most of the time. On its stage page, I compare the slowest task with the median, first by time and then by the data it read. If the slowest task also read far more data, it is skew. If every task is slow and spills to disk, the partitions are too large for their memory, so I use more partitions. If one task read a normal amount but ran long, I check its host in the Executors tab for a bad disk, long garbage collection or a lost node. A stage with only one task points to one unsplittable file or a coalesce(1). For a job that already ended, the live UI is gone, so I use the history server.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>stage page</b> (the UI page with a summary of task times and data sizes), <b>median task</b> (the middle task, the baseline for comparing), <b>spill</b> (data written to disk because it did not fit in memory), <b>fetch failure</b> (a task could not read shuffle data from another node), <b>history server</b> (rebuilds the UI of finished applications from event logs), <b>event log</b> (the record of an application that the history server reads).</p>\n        <h3>Worth knowing <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>RDD, DataFrame or Dataset:</b> an RDD is a collection of objects with no schema, so Spark cannot see inside the functions to plan better. A DataFrame has named columns and a schema, so the optimizer can prune columns, push filters down and choose the join. A Dataset adds compile-time types and exists only in Scala and Java. In PySpark, use DataFrames.</li>\n          <li><b>Cache:</b> <code>rdd.cache()</code> uses memory only. <code>df.cache()</code> uses memory and disk. Both wait for an action.</li>\n          <li><b>Lineage:</b> Spark rebuilds a lost partition from the steps that made it. It does not keep copies by default.</li>\n          <li><b>Dynamic allocation</b> adds and removes executors. It keeps idle executors that hold cached data.</li>\n          <li><b>Speculation</b> runs a second copy of a slow task. It helps with a slow node, not with skew.</li>\n          <li><b>Python functions (UDFs)</b> move data between the JVM and Python. Use built-in functions first, then pandas UDFs.</li>\n          <li><b>Streaming:</b> a watermark says how late data may be, so that Spark can drop old state. The checkpoint stores progress for a restart.</li>\n          <li><b>Spark 4.0 and later:</b> ANSI mode is on by default, so an invalid cast raises an error instead of returning null. \"What changed in 2025 and 2026: Spark, Kafka and Hadoop\" explains the fix and what AWS Glue 6.0 changed.</li>\n        </ul>\n        <h3>Leave these <span class=\"tier tier-skip\">Can skip</span></h3>\n        <ul>\n          <li>The exact split of heap memory, the order of priority between join hints, and lists of settings. Know what the main settings do. You can look up the numbers.</li>\n        </ul>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>\"The job is slow, so add executors.\" That helps only if there are more tasks waiting than cores. With one skewed task, or one gzip file, the new executors sit idle.</p>\n        </div>\n        <p class=\"small muted\">Sources: <a href=\"https://spark.apache.org/docs/latest/cluster-overview.html\" target=\"_blank\" rel=\"noopener\">cluster overview</a>, <a href=\"https://spark.apache.org/docs/latest/rdd-programming-guide.html\" target=\"_blank\" rel=\"noopener\">RDD guide</a>, <a href=\"https://spark.apache.org/docs/latest/sql-performance-tuning.html\" target=\"_blank\" rel=\"noopener\">SQL performance tuning</a>, <a href=\"https://spark.apache.org/docs/latest/tuning.html\" target=\"_blank\" rel=\"noopener\">tuning guide</a>, <a href=\"https://spark.apache.org/docs/latest/web-ui.html\" target=\"_blank\" rel=\"noopener\">web UI</a>, <a href=\"https://spark.apache.org/docs/latest/configuration.html\" target=\"_blank\" rel=\"noopener\">configuration</a>, <a href=\"https://repost.aws/knowledge-center/emr-spark-yarn-memory-limit\" target=\"_blank\" rel=\"noopener\">YARN memory limits on EMR</a>, <a href=\"https://docs.aws.amazon.com/prescriptive-guidance/latest/tuning-aws-glue-for-apache-spark/introduction.html\" target=\"_blank\" rel=\"noopener\">Spark on AWS Glue tuning guide</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Explain to a customer what a shuffle is and why it is slow.</summary><p class=\"ans\">Rows with the same key must meet in one place, so Spark writes them to local disk and sends them over the network to other executors. Disk, network and packing the data all cost time.</p></details>\n        <details><summary>A customer says, \"My Spark job was fast last week and is slow today.\" What do you ask first?</summary><p class=\"ans\">What changed: data size, code, cluster or Spark version. Then which stage is slow in the UI, and whether one task or all tasks in it are slow.</p></details>\n        <details><summary>What is the difference between an executor heap error and \"killed by YARN\"?</summary><p class=\"ans\">A heap error means that the JVM heap, which holds Spark's data and your own objects, is full. \"Killed by YARN\" means that the whole container, including Python and other memory outside the heap, went over its limit.</p></details>\n        <details><summary>In a join, one task reads 100 times more than the median. Name three fixes.</summary><p class=\"ans\">Let AQE split the skewed partition, broadcast the other table if it is small, or salt the key. Filtering out a useless hot value, such as null or \"unknown\", can also be enough.</p></details>\n        <details><summary>Why can a job that reads and writes only S3 run out of disk?</summary><p class=\"ans\">Shuffle and spill files go to the local disks of the nodes.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=spark&amp;imp=more&amp;count=all&amp;start=1\">Quiz me on Spark, More important only <span class=\"arrow\" aria-hidden=\"true\">→</span></a> <a class=\"btn\" href=\"quiz.html?topics=spark&amp;count=all&amp;start=1\">All questions</a></div>\n      </div>\n"
  },
  {
    "id": "sup-hadoop",
    "title": "Hadoop, YARN, Hive and HBase",
    "roles": [
      "support"
    ],
    "topics": [
      "hadoop"
    ],
    "order": 3,
    "from": "support-interview:sup-hadoop",
    "sub": "Where the data is, who gives out the machines, and which tool answers which question.",
    "when": "About 30 minutes with the quiz",
    "tag": "<span class=\"tag src-advice\">Documented</span>",
    "sources": 6,
    "check": [
      {
        "q": "Which question does each of these answer: HDFS, YARN, Hive, HBase?",
        "a": "HDFS: where is the data? YARN: who gets the machines? Hive: how do I query files with SQL? HBase: how do I read or change one row quickly?"
      },
      {
        "q": "An application has been in `ACCEPTED` for 30 minutes. What do you check?",
        "a": "Free memory and vCPUs, the queue's limits, the share that application masters use, and unhealthy nodes."
      },
      {
        "q": "What happens to the files when you drop a managed table, and an external one?",
        "a": "Managed: they are deleted. External: they normally stay."
      }
    ],
    "blocks": [
      {
        "h": "Short answer",
        "ask": "How does HDFS store a file, and what happens when a machine fails?",
        "p": "HDFS splits a file into blocks, 128 MB by default, and keeps 3 copies of each block on different machines. The DataNodes store the blocks, and the NameNode keeps the list of files and block locations in memory. When a DataNode stops sending heartbeats, the NameNode has new copies made from the ones that are left. For the NameNode itself, you need an Active and a Standby for failover.",
        "tier": "more",
        "part": "short"
      },
      {
        "h": "Key points",
        "ul": [
          "HDFS splits a file into blocks of 128 MB by default and keeps 3 copies on different machines.",
          "The NameNode holds the metadata in memory: the directory tree and which DataNodes hold each block.",
          "Clients read and write the data directly with the DataNodes, so it never goes through the NameNode.",
          "When a DataNode stops sending heartbeats, its blocks are copied again from the copies that are left.",
          "Small EMR clusters keep fewer copies, only one with fewer than four core nodes, so one lost node can lose data."
        ],
        "tier": "more",
        "part": "points"
      },
      {
        "h": "Follow-up questions",
        "ul": [
          "**Why are many small files a problem?** Each file and block takes up memory on the NameNode. Millions of small files can fill it while the disks are almost empty.",
          "**HDFS does not leave safe mode. What does that mean?** Safe mode is read-only until 99.9% of the blocks have been reported. If it does not end, some DataNodes are usually missing.",
          "**What does YARN do?** It shares the cluster's memory and cores. The ResourceManager decides who gets them, NodeManagers start containers, and each application has its own ApplicationMaster.",
          "**Why does a YARN node become unhealthy?** Usually its disks are over 90% full. The node gets no new containers, and its executors are lost.",
          "**Hive does not see a new partition folder. Why?** The metastore, Hive's catalog of tables and partitions, does not know about it yet. `MSCK REPAIR TABLE` or `ALTER TABLE ADD PARTITION` registers it."
        ],
        "tier": "more",
        "part": "followups"
      },
      {
        "h": "Trap",
        "trap": "\"The Secondary NameNode takes over when the NameNode fails.\" It does not. It only merges the change log into the saved image. Failover needs a Standby NameNode.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"The application is stuck in `ACCEPTED`, so debug the code.\" Its ApplicationMaster, the process that asks for containers, has usually not started yet. Look at the queue and the nodes first.",
        "tier": "more",
        "part": "trap"
      },
      {
        "h": "Trap",
        "trap": "\"More Kafka consumers always read faster.\" In a normal consumer group, each partition goes to one consumer. More consumers than partitions do not help.",
        "tier": "more",
        "part": "trap"
      }
    ],
    "html": "      <div class=\"card\">\n        <div class=\"callout\">\n          <span class=\"label\">In one minute</span>\n        <ul>\n          <li><b>HDFS</b> stores files as blocks on many machines. <b>YARN</b> gives out CPU and memory. <b>Hive</b> puts SQL tables on top of files. <b>HBase</b> looks up single rows by key.</li>\n          <li>The NameNode keeps the list of files in memory. The data itself never goes through it.</li>\n          <li>An application that is stuck in <code>ACCEPTED</code> is usually waiting for its application master to start. Look at the queue and the nodes first, not at the code.</li>\n        </ul>\n        </div>\n        <h3>HDFS <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Blocks:</b> 128 MB by default, with 3 copies on different machines. On Amazon EMR, small clusters keep fewer copies.</li>\n          <li><b>Small files:</b> each file and block takes up memory on the NameNode. Millions of small files can fill it while the disks are almost empty.</li>\n          <li><b>Secondary NameNode:</b> only merges the change log into the saved image. It cannot take over. For failover you need an Active and a Standby NameNode.</li>\n          <li><b>Safe mode:</b> read-only at startup, until 99.9% of the blocks have been reported. If it does not end, some DataNodes are usually missing.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How does HDFS store a file, and what happens when a machine fails?</b></p>\n          <p>HDFS splits a file into large blocks, 128 MB by default, and keeps 3 copies of each block on different machines. The NameNode holds the metadata in memory: the directory tree and which DataNodes hold each block. The DataNodes store the blocks, and clients read and write the data directly with them, so it never goes through the NameNode. When a DataNode stops sending heartbeats, the NameNode makes new copies of its blocks from the copies that are left. The weak points are the NameNode itself, which needs an Active and a Standby for failover, and small files, because every file and block uses NameNode memory. On Amazon EMR, small clusters keep fewer copies, only one below four core nodes, so one lost node can lose data.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>block</b> (a fixed-size piece of a file, 128 MB by default), <b>replication factor</b> (how many copies of each block, 3 by default), <b>NameNode</b> (keeps the file system metadata in memory), <b>DataNode</b> (stores blocks on its disks), <b>Standby NameNode</b> (takes over when the active one fails, which the Secondary NameNode cannot do), <b>safe mode</b> (read-only at startup, until enough blocks are reported).</p>\n        <h3>YARN <span class=\"tier tier-more\">More important</span></h3>\n        <div class=\"tw\"><table>\n          <tr><th>Part</th><th>How many</th><th>What it does</th></tr>\n          <tr><td>ResourceManager</td><td>One active for the cluster</td><td>Decides which application gets resources</td></tr>\n          <tr><td>NodeManager</td><td>One on each machine</td><td>Starts containers and reports how much they use</td></tr>\n          <tr><td>ApplicationMaster</td><td>One for each application</td><td>Asks for containers and follows the tasks. In Spark cluster mode, the driver runs inside it</td></tr>\n        </table></div>\n        <ul>\n          <li><b>Stuck in <code>ACCEPTED</code>:</b> no free memory or vCPUs, a full queue, unhealthy nodes, or the limit for application masters (10% by default with the Capacity Scheduler).</li>\n          <li><b>Unhealthy node:</b> usually its disks are over 90% full. The node gets no new containers, and its executors are lost.</li>\n          <li><b>Logs:</b> <code>yarn logs -applicationId &lt;id&gt;</code> when log aggregation is on. On EMR, look in the cluster's S3 log folder under <code>containers</code>.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>What does YARN do, and why would an application stay in ACCEPTED?</b></p>\n          <p>YARN shares the memory and cores of a cluster among applications. The ResourceManager decides who gets what. A NodeManager on each machine starts containers and reports what they use. Each application has an ApplicationMaster, which asks for containers and follows its tasks. For Spark in cluster mode, the driver runs inside it. ACCEPTED means YARN has the application but has not started its ApplicationMaster yet. So I check the scheduler for free memory and vCPUs, whether the queue is full or at its limit for application masters, and whether nodes are unhealthy, often because a disk is over 90% full. Once it runs, yarn logs with the application ID gives me the container logs.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>ResourceManager</b> (decides which application gets resources), <b>NodeManager</b> (starts and watches the containers on one machine), <b>ApplicationMaster</b> (one for each application, asks for its containers), <b>container</b> (a share of one machine's memory and cores), <b>queue</b> (a share of the cluster for a team or a kind of work), <b>log aggregation</b> (copies container logs to HDFS or S3 when the application ends).</p>\n        <h3>Hive <span class=\"tier tier-more\">More important</span></h3>\n        <ul>\n          <li><b>Metastore:</b> holds the table definitions: columns, file locations and partitions. The data stays in files.</li>\n          <li><b>Managed table:</b> dropping it deletes the files. <b>External table:</b> dropping it normally keeps them.</li>\n          <li><b>Partition:</b> a folder for each value, so filters skip whole folders. <b>Bucket:</b> a fixed number of files, chosen by a hash.</li>\n          <li><b>New folders are not seen by themselves.</b> <code>MSCK REPAIR TABLE</code> adds the missing partitions. By default it does not remove old ones.</li>\n        </ul>\n        <div class=\"callout\">\n          <span class=\"label\">Say it in 60 seconds</span>\n          <p><b>How does Hive work, and why does a query not see new data?</b></p>\n          <p>Hive puts SQL tables on top of files. The metastore holds each table's columns, file location and partitions, and the data stays in files in HDFS or S3. A query runs as jobs on an engine such as Tez or Spark. A partitioned table has a folder for each value, such as a date, so a filter on that column skips whole folders. Bucketing hashes a column into a fixed number of files, which helps joins on that column. When someone copies a new partition folder into place, the metastore does not know about it, so queries skip it until MSCK REPAIR TABLE or ALTER TABLE ADD PARTITION registers it. Dropping a managed table deletes its files. Dropping an external table normally keeps them.</p>\n        </div>\n        <p class=\"small\"><b>Key terms:</b> <b>metastore</b> (the catalog of tables, columns, locations and partitions), <b>partition</b> (a folder for each value of a column), <b>bucket</b> (one of a fixed number of files, chosen by a hash), <b>managed table</b> (Hive owns the files), <b>external table</b> (Hive only points at the files), <b>MSCK REPAIR TABLE</b> (adds partitions it finds in storage to the metastore).</p>\n        <h3>Worth knowing <span class=\"tier tier-less\">Less important</span></h3>\n        <ul>\n          <li><b>Tez</b> runs a Hive query as one graph, so it does not write to HDFS between steps as a chain of MapReduce jobs does.</li>\n          <li><b>HBase:</b> rows are sorted by key. Keys that start with a time send all writes to one server (hot-spotting). Put a hash or another field first.</li>\n          <li><b>Kafka:</b> order is kept only inside a partition, and in a normal consumer group each partition goes to one consumer. More consumers than partitions do not help. (Kafka 4 adds share groups, which work differently.)</li>\n          <li><b>Spark and MapReduce:</b> Spark plans many steps together and can keep data in memory, but its shuffles still use local disk.</li>\n        </ul>\n        <h3>Leave these <span class=\"tier tier-skip\">Can skip</span></h3>\n        <ul>\n          <li>Which rack gets which copy, the combiner in MapReduce, and Hive's default engine, which depends on the version.</li>\n        </ul>\n        <div class=\"callout trap\">\n          <span class=\"label\">Common trap</span>\n          <p>\"The Secondary NameNode takes over when the NameNode fails.\" It does not. The name is misleading, and that makes it a good way to show that you know HDFS.</p>\n        </div>\n        <p class=\"small muted\">Sources: <a href=\"https://hadoop.apache.org/docs/stable/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html\" target=\"_blank\" rel=\"noopener\">HDFS design</a>, <a href=\"https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/YARN.html\" target=\"_blank\" rel=\"noopener\">YARN</a>, <a href=\"https://hadoop.apache.org/docs/stable/hadoop-yarn/hadoop-yarn-site/CapacityScheduler.html\" target=\"_blank\" rel=\"noopener\">Capacity Scheduler</a>, <a href=\"https://hive.apache.org/docs/latest/language/managed-vs--external-tables/\" target=\"_blank\" rel=\"noopener\">Hive managed and external tables</a>, <a href=\"https://hbase.apache.org/docs/architecture/overview/\" target=\"_blank\" rel=\"noopener\">HBase overview</a>, <a href=\"https://repost.aws/knowledge-center/emr-exit-status-100-lost-node\" target=\"_blank\" rel=\"noopener\">EMR lost nodes</a>.</p>\n      </div>\n\n      <div class=\"card recall\">\n        <h3>Check yourself</h3>\n        <p class=\"muted small\">Answer out loud first, then open the answer.</p>\n        <details><summary>Which question does each of these answer: HDFS, YARN, Hive, HBase?</summary><p class=\"ans\">HDFS: where is the data? YARN: who gets the machines? Hive: how do I query files with SQL? HBase: how do I read or change one row quickly?</p></details>\n        <details><summary>The NameNode is short of memory but the disks are empty. Why?</summary><p class=\"ans\">Too many small files. Each file and block takes up memory on the NameNode.</p></details>\n        <details><summary>An application has been in <code>ACCEPTED</code> for 30 minutes. What do you check?</summary><p class=\"ans\">Free memory and vCPUs, the queue's limits, the share that application masters use, and unhealthy nodes.</p></details>\n        <details><summary>What happens to the files when you drop a managed table, and an external one?</summary><p class=\"ans\">Managed: they are deleted. External: they normally stay.</p></details>\n        <div class=\"row\" style=\"margin-top:0.9rem\"><a class=\"btn primary\" href=\"quiz.html?topics=hadoop&amp;imp=more&amp;count=all&amp;start=1\">Quiz me on Hadoop, More important only <span class=\"arrow\" aria-hidden=\"true\">→</span></a> <a class=\"btn\" href=\"quiz.html?topics=hadoop&amp;count=all&amp;start=1\">All questions</a></div>\n      </div>\n"
  }
]);
