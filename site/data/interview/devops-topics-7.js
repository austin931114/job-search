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
    "x64-diff": { t: "git-diff", g: "GitHub and Git", u: "https://git-scm.com/docs/git-diff" },
    "x64-fork": { t: "GitHub: fork a repository", g: "GitHub and Git", u: "https://docs.github.com/en/pull-requests/collaborating-with-pull-requests/working-with-forks/fork-a-repo" },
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
        "**A forced push on a shared branch.** It throws away what your colleagues pushed. On a branch of your own, `git push --force-with-lease` stops if the branch on the server has moved since your last fetch. After a `git fetch`, by you or by your editor, it no longer protects you (tested). Add `--force-if-includes`, or look at the new commits first. [[git-push]]",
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
      ] },
    { id: "conflict", group: "cicd", imp: "more", title: "Git: solving a merge conflict",
      terms: ["merge-conflict"],
      what: "A merge conflict means that two branches changed the same lines, or that one changed a file and the other deleted it. Git joins the rest by itself and asks you to decide here. [[git-conflict]]",
      why: "Two candidate reports ask it in these words, and it's a daily task in every team. The answer shows if you talk to the other author and test the result.",
      q: "How do you solve a merge conflict?",
      short: "I run git status to see which files are in conflict. In each one I read both versions and find out why each side changed it. If that isn't clear, I ask the other author. I write the version that keeps both intentions and delete the marker lines. Then I run the tests, git add the files and finish the merge. If I get lost, git merge --abort takes me back to the start.",
      points: [
        "`git status` lists the files in conflict.",
        "Read both sides, and understand why each one changed.",
        "Ask the other author when the reason isn't clear.",
        "Keep both intentions, delete the marker lines, and run the tests.",
        "`git add` and finish the merge, or go back with `--abort`."
      ],
      a: "A conflict means that my branch and the other one changed the same lines, so Git doesn't guess. First I run git status, which lists the files. I open each one and look at the markers. The upper part is my branch, and the lower part is the one I'm merging in. I don't just pick a side. I want to know why each line changed, so I look at the commits, and I ask the other author if it isn't clear. Then I write the version that keeps both intentions, and delete the three marker lines. Before I finish, I run the tests, because the code can be wrong even without a marker left. Then I run git add and git commit, and push. If it goes wrong, git merge --abort brings me back to the start. To have fewer conflicts, I keep my branches small and bring in main often.",
      basis: "know",
      ex: { label: "The markers in the file", code: "<<<<<<< HEAD\ntimeout = 30\n=======\ntimeout = 60\n>>>>>>> feature", note: "In a merge, the upper part is your branch, and the lower part is the one you're merging in. [[git-conflict]]" },
      breaks: [
        "**Taking one side without reading.** The other person's fix is gone, and no tool warns you.",
        "**A marker line left in the file.** `git diff --check` finds them before you commit. [[x64-diff]]",
        "**No conflict, and still broken.** One branch renamed a function, and the other still calls the old name. Git sees nothing, and the tests do."
      ],
      cmds: [
        { c: "git status", m: "Lists the files that are in conflict." },
        { c: "git log --merge -p FILE", m: "The commits of both sides that touched this file. [[git-conflict]]" },
        { c: "git add FILE && git commit", m: "Marks the file as solved and finishes the merge. [[git-conflict]]" },
        { c: "git merge --abort", m: "Goes back to before the merge. [[git-merge]]" }
      ],
      next: [
        { q: "Do you merge or rebase?", a: "A merge keeps both lines of work and ties them together with one more commit. A rebase puts my commits on top of the newest main as new commits, so the history is one straight line. I rebase commits that only I have, before I open the pull request. I merge what others already use, because a rebase replaces commits. [[x59-rebase]]" },
        { q: "What do \"ours\" and \"theirs\" mean?", a: "In a merge, \"ours\" is my branch and \"theirs\" is the one coming in. In a rebase it's the other way round: \"ours\" is the branch that I'm moving onto, and \"theirs\" is my own commit (tested). So I read the text before I take a whole side. [[x59-rebase]]" },
        { q: "What is the difference between a fork and a clone?", a: "A clone is a copy of the repository on my computer. A fork is a copy on the server, such as on GitHub, under my own account. I fork when I may not push to the original: I push to my fork and open a pull request from there. [[x64-fork]]" },
        { q: "How do you avoid conflicts?", a: "Small branches that live for a day or two, main brought in often, and no large reformatting in the same change as a fix. When two people have to work on the same file, they talk first." }
      ] }
  ]);
})();
