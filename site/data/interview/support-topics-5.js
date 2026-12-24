// Support and customer interview guide, part 5: how many customers or projects somebody can look after at once.
// Written 2026-12-24. Two implementation candidates report it from the first call. The hours are an example to calculate with, not a survey.
(function () {
  var G = window.INTERVIEW.support;
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "g5-bank": { g: "This site's question bank: reports from 2024 to 2026, counted", t: "Asked questions for program, implementation and supply chain jobs, with a link to each report", u: "https://github.com/austin931114/job-search/blob/main/research_notes/Asked%20questions%20by%20job/program-supply.json" }
  });
  G.topics = (G.topics || []).concat([
    { id: "a-load", group: "account", imp: "more", title: "\"How many customers did you look after at once?\"",
      why: "Two implementation candidates reported it from the call with the recruiter: how many customers and projects at the same time, and how much they were worth. [[g5-bank]] The recruiter compares your number with the load of the open job.",
      what: "A number alone doesn't say much. Ten small customers can be less work than one large one. So give the number, the size, and what you did for them. If you never had customers, use what you did have, and say what it was.",
      table: { title: "Give the number with its frame", head: ["Part", "Example"],
        rows: [
          ["How many at once", "\"Six projects at the same time\""],
          ["How large", "\"From 20 to 300 users\", or \"about $400,000 a year in total\""],
          ["Your part", "\"I led four of them. In two, I did the data import\""],
          ["How long each one took", "\"Six to ten weeks\""],
          ["What it led to", "\"Five went live on the planned day\""]
        ] },
      more: [
        "**The numbers in the model answer are made up.** Put in your own, and only true ones.",
        { title: "Work out what's possible (an example)", items: [
          "A week has 40 hours. Take away 10 for team meetings, mail and learning. 30 are left.",
          "A project at the start needs about 8 hours a week, one in the middle 4, one near the end 2.",
          "So 2 new ones, 2 in the middle and 3 near the end need 16 + 8 + 6 = 30 hours.",
          "That's 7 projects. With 5 new ones at once, it would be 40 hours, and that doesn't fit."
        ] },
        "**So the honest answer to \"how many can you do?\"** is a question back: how large are they, how long do they take, and who else helps? Then say a number for that case.",
        { title: "If you don't have customers in your past", items: [
          "Count what's close: open tickets, users you supported, people in a class, orders in a shift, projects in a term.",
          "Say what it was. \"I had 15 open tickets on a normal day\" is clear and true.",
          "Then make the link: \"The way I kept them in order is the same.\""
        ] },
        "**You don't know the revenue?** Say so. \"I didn't see the contract value. They had about 50 to 200 users each.\" That's better than a guess, because a reference call can check it."
      ],
      breaks: [
        "**Making the number bigger.** The next question is \"how did you keep track of them?\"",
        "**Naming customers that are secret.** Say \"a hospital with 300 users\".",
        "**Only a number.** Without the size, 30 can sound like chaos or like nothing.",
        "**\"As many as you need.\"** It sounds like somebody who never planned a week."
      ],
      checks: [
        "**Book of business:** All customers that one person looks after, with what they pay.",
        "**Go-live:** The day when the customer starts to use the system for real work.",
        "**Load:** The hours that the open projects need each week."
      ],
      next: [
        { q: "How did you keep track of all of them?", a: "One list with a line for each customer: next step, who does it, by when, and red, yellow or green. I look at it every morning. Each Friday, I write a short update to every customer, even if nothing changed." },
        { q: "Two customers need you at the same time. Who comes first?", a: "The one where work has stopped, or where a date can't move, such as a go-live. I tell the other one right away when I'll be there. If both are urgent, I ask my manager for help before I'm late, not after." },
        { q: "Our people have 25 customers each. Is that OK for you?", a: "I'd ask what a normal customer needs in a month, and how many are new. If most of them run without problems, 25 can work with a fixed rhythm. If ten of them start at the same time, I'd want to know who helps." }
      ],
      q: "How many customers or projects did you look after at once, and how large were they?",
      a: "At my last job, I had six projects at the same time on average, and eight in the busiest month. Most customers had between fifty and two hundred users. I led four of them from the first meeting to the go-live, and in the other two I did the data import. One project took about eight weeks. I didn't see the contract values, so I can't give you a number there. To keep them in order, I had one list with the next step, the person and the date for each project, and I started the day with it. I also tried not to start more than two in the same week, because the first two weeks take the most time. When a third one came in at once, I told my manager early, and we moved the start by a week. How is it here? How many projects does one person have, and how long does a normal one take?",
      short: "I had six projects at once on average, and eight in the busiest month. Most customers had fifty to two hundred users, and a project took about eight weeks. I led four and did the data import for two. I didn't see the contract values. I kept one list with the next step, the person and the date for each project. How many does one person have here, and how large are they?",
      points: ["**Number and size.** How many at once, how large, and how long each one took.", "**Your own part.** Say what you led and what you only helped with.", "**Stay with the truth.** If you don't know the revenue, say it and give the number of users.", "**How you kept order.** One list: next step, person, date.", "**Ask back.** How many does one person have here, and how large are they?"],
      basis: "sample", s: "g5-bank" }
  ]);
})();
