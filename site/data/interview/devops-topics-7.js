// Containers and pipelines interview guide, part 9: fetch, pull, merge and rebase. Written 2026-12-23.
// Why it was added: the difference between fetch and pull is one of the most read questions of Git learners (3.8 million views),
// interviews name Git, and the guide only had the way back (revert and reset). No report names this question, so it is tagged
// Less important. Record: research/59-exam-and-course-questions-2026-12-23.md. Every fact was read on the linked page that day.
(function () {
  var G = window.INTERVIEW.devops;
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "x59-pull": { t: "git-pull", g: "GitHub and Git", u: "https://git-scm.com/docs/git-pull" },
    "x59-fetch": { t: "git-fetch", g: "GitHub and Git", u: "https://git-scm.com/docs/git-fetch" },
    "x59-rebase": { t: "git-rebase", g: "GitHub and Git", u: "https://git-scm.com/docs/git-rebase" },
    "x59-book": { t: "Pro Git: rebasing, and when not to", g: "GitHub and Git", u: "https://git-scm.com/book/en/v2/Git-Branching-Rebasing" }
  });
  G.topics = G.topics.concat([
    { id: "gitsync", group: "cicd", imp: "less", title: "Git: fetch, pull, merge and rebase",
      terms: ["git-revert", "git-reset"],
      what: "`git fetch` only downloads what is new. `git pull` downloads it and joins it with your branch. [[x59-pull]] You can join in two ways: a **merge** keeps both lines and ties them together, and a **rebase** puts your own commits on top of the others, as new commits. [[x59-rebase]]",
      why: "The difference between fetch and pull is among the most read questions of Git learners. In interviews it comes as a small case: your push is refused.",
      q: "Your push is rejected, because main has moved on. What do you do?",
      short: "Somebody pushed before me. First I run git fetch, which only downloads, and look at what's new. My commits are still only on my laptop, so I rebase them on top of main, and the history stays a straight line. If others already have my commits, I merge instead. Then I run the tests and push again. I never force a push to main.",
      points: [
        "The push is refused so that nobody's commits get lost.",
        "`git fetch` first: it downloads and changes no file of yours.",
        "Rebase commits that only you have. Merge what others already use.",
        "Run the tests after joining, because Git can't see broken logic.",
        "Never force a push to a shared branch."
      ],
      a: "The server refuses because main has commits that I don't have, and my push would throw them away. So I don't force anything. I run git fetch. It downloads the new commits and changes nothing in my files. With git log I look at what came in. Then I have two ways to join it. A merge keeps both lines and ties them together with one more commit. A rebase takes my own commits off, moves my branch to the new main, and puts them back on top one by one. The history is then a straight line. I rebase commits that nobody else has yet, and I merge a branch that others work on. A rebase makes new commits in place of the old ones, and others may already have the old ones. Git pull does both steps at once, fetch and then join. By default it only moves forward when I have no commits of my own. Otherwise it stops, and I choose. After that I run the tests, because two changes can fit for Git and still break each other. Then I push.",
      basis: "know",
      breaks: [
        "**A rebase of commits that others have.** They still hold the old ones, and the same work shows up twice. Never rebase what you have already pushed to a shared branch. [[x59-book]]",
        "**A forced push on a shared branch.** It throws away what your colleagues pushed. On a branch of your own, `git push --force-with-lease` stops if somebody else has pushed in between. [[git-push]]",
        "**Lost in a conflict.** `git merge --abort` or `git rebase --abort` takes you back to the start. [[git-merge x59-rebase]]"
      ],
      cmds: [
        { c: "git fetch", m: "Downloads new commits. Your branch and your files stay as they are. [[x59-fetch]]" },
        { c: "git log --oneline HEAD..origin/main", m: "The commits that main has and you don't." },
        { c: "git rebase origin/main", m: "Puts your own commits on top of the new main. [[x59-rebase]]" },
        { c: "git pull --rebase", m: "Fetch and rebase in one step. `--no-rebase` merges instead. [[x59-pull]]" }
      ],
      next: [
        { q: "What is the difference between main and origin/main?",
          a: "main is my own branch. origin/main is my copy of where main was on the server when I last fetched. It doesn't move by itself, so it can be out of date. That's why I fetch first. [[x59-fetch]]" },
        { q: "Your branch has 14 small commits, and the team wants one. How do you do that?",
          a: "I squash them. On GitHub, the button for the pull request can do it. By hand, `git rebase -i origin/main` lists my commits, and I mark which ones to fold into the one before. It replaces commits, so I do it on my own branch, before others build on it. [[x59-rebase]]" },
        { q: "The rebase stops with a conflict. How do you go on?",
          a: "`git status` lists the files. I decide what is right, with the author of the other change if I need to, and delete the marker lines. Then I run git add and `git rebase --continue`. It can stop again at the next commit. If I get lost, `git rebase --abort` brings me back. [[x59-rebase]]" }
      ] }
  ]);
})();
