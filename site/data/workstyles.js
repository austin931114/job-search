// Work styles practice (Amazon online assessment): the 16 Leadership Principles with one-line summaries in plain words,
// 22 two-statement items and 24 rating statements. Original practice items, not Amazon's. From aws-support-prep/workstyles.html.
window.WORKSTYLES = {
 "src": "https://www.aboutamazon.com/about-us/leadership-principles",
 "from": "aws-support-prep/workstyles.html",
 "lp": [
  {
   "key": "co",
   "name": "Customer Obsession",
   "text": "Start from the customer and work backwards. Earn and keep customer trust."
  },
  {
   "key": "ow",
   "name": "Ownership",
   "text": "Act for the whole company and the long term. Never say \"that's not my job\"."
  },
  {
   "key": "is",
   "name": "Invent and Simplify",
   "text": "Look for new ideas everywhere and find simpler ways."
  },
  {
   "key": "ar",
   "name": "Are Right, A Lot",
   "text": "Use strong judgment, seek other views, and try to disprove your own beliefs."
  },
  {
   "key": "lc",
   "name": "Learn and Be Curious",
   "text": "Keep learning and explore new possibilities."
  },
  {
   "key": "hd",
   "name": "Hire and Develop the Best",
   "text": "Raise the bar with every hire and coach others."
  },
  {
   "key": "hs",
   "name": "Insist on the Highest Standards",
   "text": "Do not pass defects down the line. Fix problems so they stay fixed."
  },
  {
   "key": "tb",
   "name": "Think Big",
   "text": "Set a bold direction and look for new ways to serve customers."
  },
  {
   "key": "ba",
   "name": "Bias for Action",
   "text": "Speed matters. Many decisions are reversible and do not need long study."
  },
  {
   "key": "fr",
   "name": "Frugality",
   "text": "Accomplish more with less."
  },
  {
   "key": "et",
   "name": "Earn Trust",
   "text": "Listen, speak candidly, treat others with respect, and admit your own mistakes."
  },
  {
   "key": "dd",
   "name": "Dive Deep",
   "text": "Stay close to the details and question metrics that do not match the anecdotes."
  },
  {
   "key": "bb",
   "name": "Have Backbone; Disagree and Commit",
   "text": "Challenge decisions respectfully when you disagree. Once decided, commit fully."
  },
  {
   "key": "dr",
   "name": "Deliver Results",
   "text": "Focus on the key inputs and deliver them with quality and on time."
  },
  {
   "key": "be",
   "name": "Strive to be Earth's Best Employer",
   "text": "Create a safer, more productive, more diverse, and more just work environment. Lead with empathy."
  },
  {
   "key": "br",
   "name": "Success and Scale Bring Broad Responsibility",
   "text": "Be humble and thoughtful about the secondary effects of your actions. Leave things better than you found them."
  }
 ],
 "pairs": [
  {
   "id": "ws-p01",
   "from": "support:workstyles.PAIRS[0]",
   "a": {
    "t": "When a customer problem is outside my area, I stay with it until the right person has taken it.",
    "lp": "ow",
    "fit": true
   },
   "b": {
    "t": "When a customer problem is outside my area, I tell the customer which team to contact.",
    "lp": "ow",
    "fit": false
   },
   "note": "The second statement is a polite form of \"that's not my job\"."
  },
  {
   "id": "ws-p02",
   "from": "support:workstyles.PAIRS[1]",
   "a": {
    "t": "I act on a reversible decision with about 70% of the information.",
    "lp": "ba",
    "fit": true
   },
   "b": {
    "t": "I wait for complete information before I decide, even for small decisions.",
    "lp": "ba",
    "fit": false
   },
   "note": "Bias for Action applies to reversible decisions. For decisions that cannot be undone, more study is justified."
  },
  {
   "id": "ws-p03",
   "from": "support:workstyles.PAIRS[2]",
   "a": {
    "t": "When I disagree with a decision, I say so in the meeting.",
    "lp": "bb",
    "fit": true
   },
   "b": {
    "t": "When I disagree with a decision, I stay quiet to keep the team in harmony.",
    "lp": "bb",
    "fit": false
   },
   "note": "The principle says leaders \"do not compromise for the sake of social cohesion\"."
  },
  {
   "id": "ws-p04",
   "from": "support:workstyles.PAIRS[3]",
   "a": {
    "t": "After a decision goes against my view, I support it fully.",
    "lp": "bb",
    "fit": true
   },
   "b": {
    "t": "After a decision goes against my view, I do my part but keep reminding people of my objection.",
    "lp": "bb",
    "fit": false
   },
   "note": "The second half of the principle is \"commit wholly\"."
  },
  {
   "id": "ws-p05",
   "from": "support:workstyles.PAIRS[4]",
   "a": {
    "t": "When I make a mistake, I tell the people affected before they find it.",
    "lp": "et",
    "fit": true
   },
   "b": {
    "t": "When I make a mistake, I fix it quietly so nobody needs to worry.",
    "lp": "et",
    "fit": false
   },
   "note": "Earn Trust asks for candor and for being \"vocally self-critical\"."
  },
  {
   "id": "ws-p06",
   "from": "support:workstyles.PAIRS[5]",
   "a": {
    "t": "When a metric looks fine but customers complain, I investigate the complaints.",
    "lp": "dd",
    "fit": true
   },
   "b": {
    "t": "When a metric looks fine but customers complain, I trust the metric.",
    "lp": "dd",
    "fit": false
   },
   "note": "Dive Deep says to be skeptical \"when metrics and anecdote differ\"."
  },
  {
   "id": "ws-p07",
   "from": "support:workstyles.PAIRS[6]",
   "a": {
    "t": "I would rather miss a deadline by a day than send out work I know has a defect.",
    "lp": "hs",
    "fit": true
   },
   "b": {
    "t": "I send work out on time and let the next team catch any defects.",
    "lp": "hs",
    "fit": false
   },
   "note": "Highest Standards: defects \"do not get sent down the line\"."
  },
  {
   "id": "ws-p08",
   "from": "support:workstyles.PAIRS[7]",
   "a": {
    "t": "I judge my day by whether the customer's problem was solved.",
    "lp": "co",
    "fit": true
   },
   "b": {
    "t": "I judge my day by how many cases I closed.",
    "lp": "co",
    "fit": false
   },
   "note": "A closed case is an output. A solved problem is the customer outcome."
  },
  {
   "id": "ws-p09",
   "from": "support:workstyles.PAIRS[8]",
   "a": {
    "t": "When I hold a strong opinion, I look for evidence that I am wrong.",
    "lp": "ar",
    "fit": true
   },
   "b": {
    "t": "When I hold a strong opinion, I look for evidence that supports it.",
    "lp": "ar",
    "fit": false
   },
   "note": "Are Right, A Lot: leaders \"work to disconfirm their beliefs\"."
  },
  {
   "id": "ws-p10",
   "from": "support:workstyles.PAIRS[9]",
   "a": {
    "t": "I learn a new tool when my current one already works, because it may work better.",
    "lp": "lc",
    "fit": true
   },
   "b": {
    "t": "I keep to the tools I know when they already work.",
    "lp": "lc",
    "fit": false
   },
   "note": "Neither is wrong in every case. The first reflects curiosity. The second can reflect frugality with time."
  },
  {
   "id": "ws-p11",
   "from": "support:workstyles.PAIRS[10]",
   "a": {
    "t": "I prefer to act quickly and correct the course as I learn.",
    "lp": "ba",
    "fit": true
   },
   "b": {
    "t": "I prefer to understand the details before I act.",
    "lp": "dd",
    "fit": true
   },
   "note": "Both are principles. Support work needs fast mitigation and careful diagnosis. Know which one you lean toward."
  },
  {
   "id": "ws-p12",
   "from": "support:workstyles.PAIRS[11]",
   "a": {
    "t": "I would rather solve the customer's request exactly as asked.",
    "lp": "co",
    "fit": true
   },
   "b": {
    "t": "I would rather find the cause so the problem never returns, even if it takes longer.",
    "lp": "hs",
    "fit": true
   },
   "note": "Both are principles. In an outage, restore service first and then remove the cause."
  },
  {
   "id": "ws-p13",
   "from": "support:workstyles.PAIRS[12]",
   "a": {
    "t": "I am most proud when I finish what I promised on time.",
    "lp": "dr",
    "fit": true
   },
   "b": {
    "t": "I am most proud when I find a simpler way to do the work.",
    "lp": "is",
    "fit": true
   },
   "note": "Both are principles."
  },
  {
   "id": "ws-p14",
   "from": "support:workstyles.PAIRS[13]",
   "a": {
    "t": "I speak up when I think a senior colleague is wrong.",
    "lp": "bb",
    "fit": true
   },
   "b": {
    "t": "I listen carefully before I form a view.",
    "lp": "et",
    "fit": true
   },
   "note": "Both are principles. Earn Trust starts with \"listen attentively\"."
  },
  {
   "id": "ws-p15",
   "from": "support:workstyles.PAIRS[14]",
   "a": {
    "t": "I enjoy teaching a colleague something I know.",
    "lp": "hd",
    "fit": true
   },
   "b": {
    "t": "I enjoy learning something I do not know.",
    "lp": "lc",
    "fit": true
   },
   "note": "Both are principles."
  },
  {
   "id": "ws-p16",
   "from": "support:workstyles.PAIRS[15]",
   "a": {
    "t": "I look for a way to do the task with the resources I already have.",
    "lp": "fr",
    "fit": true
   },
   "b": {
    "t": "I look for a way to make the result much bigger than what was asked.",
    "lp": "tb",
    "fit": true
   },
   "note": "Both are principles."
  },
  {
   "id": "ws-p17",
   "from": "support:workstyles.PAIRS[16]",
   "a": {
    "t": "I take on a problem that nobody owns.",
    "lp": "ow",
    "fit": true
   },
   "b": {
    "t": "I focus on delivering my own commitments first.",
    "lp": "dr",
    "fit": true
   },
   "note": "Both are principles. Many teams need both: deliver your commitments and do not ignore problems without an owner."
  },
  {
   "id": "ws-p18",
   "from": "support:workstyles.PAIRS[17]",
   "a": {
    "t": "I admit what I do not know, even to a customer.",
    "lp": "et",
    "fit": true
   },
   "b": {
    "t": "I find the answer myself before I say anything.",
    "lp": "dd",
    "fit": true
   },
   "note": "Both are principles. With a customer waiting, say what you know and when you will have the rest."
  },
  {
   "id": "ws-p19",
   "from": "research/88-technician-online-test-2026-12-28.md",
   "a": {
    "t": "I start with a small safe step and learn from it.",
    "lp": "ba",
    "fit": true
   },
   "b": {
    "t": "I read all the steps before I touch anything.",
    "lp": "dd",
    "fit": true
   },
   "note": "Both are principles. With hardware, a step that can't be undone is worth the reading."
  },
  {
   "id": "ws-p20",
   "from": "research/88-technician-online-test-2026-12-28.md",
   "a": {
    "t": "I finish one task before I open the next.",
    "lp": "dr",
    "fit": true
   },
   "b": {
    "t": "I switch tasks when something more urgent comes in.",
    "lp": "co",
    "fit": true
   },
   "note": "Both are principles. Whoever switches also has to come back to the first task."
  },
  {
   "id": "ws-p21",
   "from": "research/88-technician-online-test-2026-12-28.md",
   "a": {
    "t": "I raise a concern at once, in the group.",
    "lp": "bb",
    "fit": true
   },
   "b": {
    "t": "I raise a concern after I have checked my facts.",
    "lp": "ar",
    "fit": true
   },
   "note": "Both are principles. When somebody could get hurt, say it at once."
  },
  {
   "id": "ws-p22",
   "from": "research/88-technician-online-test-2026-12-28.md",
   "a": {
    "t": "I ask for help early.",
    "lp": "et",
    "fit": true
   },
   "b": {
    "t": "I try several ideas before I ask for help.",
    "lp": "ow",
    "fit": true
   },
   "note": "Both are principles. Decide before you start how long you try alone."
  }
 ],
 "rate": [
  {
   "id": "ws-r01",
   "from": "support:workstyles.RATE[0]",
   "k": "own",
   "lp": "ow",
   "t": "I follow a problem to its end even when it is not my assigned task."
  },
  {
   "id": "ws-r02",
   "from": "support:workstyles.RATE[1]",
   "k": "own",
   "lp": "ow",
   "rev": true,
   "t": "Once I pass a problem to another team, it is no longer my concern."
  },
  {
   "id": "ws-r03",
   "from": "support:workstyles.RATE[2]",
   "k": "act",
   "lp": "ba",
   "t": "I am comfortable making a decision before I have all the facts, when the decision can be undone."
  },
  {
   "id": "ws-r04",
   "from": "support:workstyles.RATE[3]",
   "k": "act",
   "lp": "ba",
   "rev": true,
   "t": "I delay small decisions until I am certain."
  },
  {
   "id": "ws-r05",
   "from": "support:workstyles.RATE[4]",
   "k": "cust",
   "lp": "co",
   "t": "I change my plan for the day when a customer needs something urgent."
  },
  {
   "id": "ws-r06",
   "from": "support:workstyles.RATE[5]",
   "k": "cust",
   "lp": "co",
   "rev": true,
   "t": "Customer requests that interrupt my planned work annoy me."
  },
  {
   "id": "ws-r07",
   "from": "support:workstyles.RATE[6]",
   "k": "trust",
   "lp": "et",
   "t": "I tell my team about my mistakes without being asked."
  },
  {
   "id": "ws-r08",
   "from": "support:workstyles.RATE[7]",
   "k": "trust",
   "lp": "et",
   "rev": true,
   "t": "I avoid mentioning a mistake when nobody noticed it."
  },
  {
   "id": "ws-r09",
   "from": "support:workstyles.RATE[8]",
   "k": "deep",
   "lp": "dd",
   "t": "I read the raw logs or data myself and do not rely only on a summary."
  },
  {
   "id": "ws-r10",
   "from": "support:workstyles.RATE[9]",
   "k": "deep",
   "lp": "dd",
   "rev": true,
   "t": "The details bore me. I prefer that someone else checks them."
  },
  {
   "id": "ws-r11",
   "from": "support:workstyles.RATE[10]",
   "k": "back",
   "lp": "bb",
   "t": "I voice my disagreement even when the room is against me."
  },
  {
   "id": "ws-r12",
   "from": "support:workstyles.RATE[11]",
   "k": "back",
   "lp": "bb",
   "rev": true,
   "t": "I agree in meetings to avoid conflict, even when I have doubts."
  },
  {
   "id": "ws-r13",
   "from": "support:workstyles.RATE[12]",
   "k": "std",
   "lp": "hs",
   "t": "I redo my work when I see that it could be clearly better."
  },
  {
   "id": "ws-r14",
   "from": "support:workstyles.RATE[13]",
   "k": "std",
   "lp": "hs",
   "rev": true,
   "t": "\"Good enough\" is fine for most of my work."
  },
  {
   "id": "ws-r15",
   "from": "support:workstyles.RATE[14]",
   "k": "learn",
   "lp": "lc",
   "t": "I study topics outside my job in my own time because I want to understand them."
  },
  {
   "id": "ws-r16",
   "from": "support:workstyles.RATE[15]",
   "k": "learn",
   "lp": "lc",
   "rev": true,
   "t": "I learn new things only when my job requires it."
  },
  {
   "id": "ws-r17",
   "from": "support:workstyles.RATE[16]",
   "k": "res",
   "lp": "dr",
   "t": "I finish what I commit to, even when obstacles appear."
  },
  {
   "id": "ws-r18",
   "from": "support:workstyles.RATE[17]",
   "k": "res",
   "lp": "dr",
   "rev": true,
   "t": "When a task gets hard, I move to something else and return later, if at all."
  },
  {
   "id": "ws-r19",
   "from": "support:workstyles.RATE[18]",
   "k": "right",
   "lp": "ar",
   "t": "I ask people who disagree with me to explain their view."
  },
  {
   "id": "ws-r20",
   "from": "support:workstyles.RATE[19]",
   "k": "right",
   "lp": "ar",
   "rev": true,
   "t": "When I am sure, other opinions do not change my mind."
  },
  {
   "id": "ws-r21",
   "from": "support:workstyles.RATE[20]",
   "k": "simp",
   "lp": "is",
   "t": "I look for ways to remove steps from a process."
  },
  {
   "id": "ws-r22",
   "from": "support:workstyles.RATE[21]",
   "k": "simp",
   "lp": "is",
   "rev": true,
   "t": "I follow the existing process even when I see a simpler way."
  },
  {
   "id": "ws-r23",
   "from": "support:workstyles.RATE[22]",
   "k": "dev",
   "lp": "hd",
   "t": "I spend time helping newer colleagues improve."
  },
  {
   "id": "ws-r24",
   "from": "support:workstyles.RATE[23]",
   "k": "dev",
   "lp": "hd",
   "rev": true,
   "t": "Helping colleagues slows my own work, so I avoid it."
  }
 ],
 "scale": [
  "Not at all like me",
  "A little like me",
  "Somewhat like me",
  "Mostly like me",
  "Very much like me"
 ]
};
