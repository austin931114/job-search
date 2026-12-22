// Linux interview guide, part 6: Leadership Principle questions that fit a Linux and support interview.
// Text in [square brackets] is a blank that only the owner can fill in. Nothing in these answers is invented experience.
(function () {
  var G = window.INTERVIEW.linux;
  G.leadership = {
    intro: "Amazon mixes these questions with the technical ones. Its own guide asks for real examples in the STAR form: Situation, Task, Action, Result. Say \"I\", not \"we\", and give numbers when you have them. [[s-interview]]",
    tip: "The answers below take 60 to 90 seconds. Amazon says that a STAR answer often takes 2 to 3 minutes, so there is room for your own details. Fill every blank in [brackets] with the truth before the interview, and delete what you can't fill. [[s-interview]]",
    items: [
      { id: "dive", name: "Dive Deep", imp: "more",
        official: "Leaders \"stay connected to the details\" and \"are skeptical when metrics and anecdote differ\". [[s-lp]]",
        plain: "Go to the real cause. Do not stop at the first explanation, and do not trust a green dashboard more than the customer.",
        qs: [
          { id: "lp-cause", imp: "more", q: "Tell me about a time when you had to find the real cause of a difficult problem.",
            a: "At Proptimal, where I was the freelance tech lead in 2026, our app crashed in production. [One sentence: what the users saw, and when.] My task was to bring it back and to find out why it happened. I did not want to guess, so I went to the logs. [Your real steps, for example: the exact time, the first error, what was deployed before.] The log showed [what you found]. Before I changed anything, I wanted to be sure, so I [how you proved it]. Then I [your fix] and deployed it. [The result: how long it took, and that the crash did not come back.] After that I also [what you added, for example an alarm, a test or a better log line]. The lesson for me is that the last error in a log is often only a result. The first one is usually closer to the cause.",
            basis: "work", own: "This is your strongest story for a support job. Fill in the blanks first, and practice this one out loud." },
          { id: "lp-green", imp: "less", q: "The dashboard is green, but a customer says that the service is slow. What do you do?",
            a: "I believe the customer first. A dashboard shows only what somebody decided to measure. So I ask for details: which page, since when, from which place, always or sometimes? Then I try to see the problem myself, from the side of the customer, for example with curl and its timing. I also look behind the average. If one request in fifty is slow, the average still looks fine, so I look at the slowest requests and at every single server. Then I go through the layers one by one: the name, the connection, the server, the app, the database. At Volvo Cars I helped users with VPN and network problems. There, a platform can be healthy and a user still can't work, because the problem is on the way between them. So a green dashboard tells me where the problem probably is not. It does not close the case. At the end I would add a check that sees what the customer sees.",
            basis: "work", s: "s-lp m-curl" }
        ] },
      { id: "own", name: "Ownership", imp: "more",
        official: "Owners \"act on behalf of the entire company\" and never say \"that's not my job\". [[s-lp]]",
        plain: "Take the problem until it is solved, also the parts that nobody gave you.",
        qs: [
          { id: "lp-start", imp: "more", q: "Tell me about something you took from start to finish.",
            a: "At Volvo Cars, an internal image service needed a server with a GPU, a graphics processor, in AWS. [Why it was needed, and who used it.] I took this task from start to finish. I set up the EC2 instance, installed the GPU drivers, and ran several containers on it for the service. The hardest part was [for example: the right driver version, or starting everything again after a reboot], and I solved it by [your real steps]. I also thought about the time after the first day: [for example updates, costs, or a note for the team]. The result was [a number: users, time saved, or how long it ran]. If I did it again today, I would write the whole setup as code. I used Terraform in the same job, and with code, a new server is ready in minutes, and nobody depends on what I remember.",
            basis: "work", own: "Three numbers would make this answer strong: how many users, how long the setup took, and how long it ran." },
          { id: "lp-notaws", imp: "more", q: "A customer's problem turns out not to be an AWS problem. What do you do?",
            a: "I don't stop at \"this is not our problem\", because the customer still has a problem. First I make sure that I am right, and I show the proof, for example: the network path is open, and here is the test, but the app itself does not answer. Then I help with the next step. I explain in plain words what is wrong and which command shows it. I send the right page of the documentation, and I say who can fix it, for example their developer or the maker of the software. I also say clearly where my help ends, so that they don't wait for me. At Volvo Cars I worked in this way with our data platform, which had more than 1,000 users. Many questions were not about the platform itself, but about sign-in, group access, the VPN or the network. For the user it was one problem: \"I can't work\". So I helped until they could work.",
            basis: "work", own: "Add one real case where the problem was the VPN or the network, and how it ended." }
        ] },
      { id: "learn", name: "Learn and Be Curious", imp: "more",
        official: "Leaders are \"never done learning\" and \"always seek to improve themselves\". [[s-lp]]",
        plain: "Show that you see your gaps, and that you close them with a method.",
        qs: [
          { id: "lp-quick", imp: "more", q: "Tell me about something technical that you had to learn quickly.",
            a: "At Volvo Cars, I had to run containers on an EC2 instance with a GPU, for an internal image service. [Say honestly how much you knew before about GPU drivers, and how much time you had.] I made a plan with small steps: [for example: first the instance, then the driver, then one container that can see the GPU, then all containers]. [One thing that did not work at first, and how you found the reason.] In the end, the drivers were installed, and several containers ran on that server for the service. [How long it took you.] What I would tell a colleague is this: check every step before you start the next one, because then you always know where the mistake is. That is also how I learn Linux now: one small goal, one test, and then the next goal.",
            basis: "work", own: "If Terraform, Helm or Kubernetes was the bigger jump for you, use that story with the same structure." },
          { id: "lp-weak", imp: "more", q: "What is a weak point in your Linux knowledge, and what do you do about it?",
            a: "I use the command line, Docker, Git and Python every day. So I am comfortable with processes, files, logs and networks from the side of a developer. My weaker side is classic server administration: repairing a server that does not boot, LVM, or SELinux. In my jobs, Kubernetes or a cloud platform did much of this work. I am closing this gap with a method. I go through the typical failures one by one, I learn the order of the checks, and I test myself with questions. [One thing you practiced on a real server, for example: a wrong line in fstab on a test instance, and how you repaired it.] I also know what to do when I reach my limit. I say it openly, I use the official documentation, and I ask a colleague early. A customer does not need me to know everything. They need me to be honest and to stay with the problem until it is solved.",
            basis: "work", own: "Check that every sentence is true for you. One hour of practice on a small test instance would give you a real example here." }
        ] },
      { id: "trust", name: "Earn Trust", imp: "more",
        official: "Leaders \"listen attentively, speak candidly, and treat others respectfully\". [[s-lp]]",
        plain: "Listen, tell the truth, also when it is not nice, and do what you promised.",
        qs: [
          { id: "lp-explain", imp: "more", q: "Tell me about a time when you explained something technical to a person who is not technical.",
            a: "At Volvo Cars I worked on a data platform with more than 1,000 users. Many of them were not comfortable with the terminal, but they needed it for the setup. I helped them with the setup steps, the sign-in, the group access and the VPN. [One real person or team: what they wanted to do, and where they were stuck.] My goal was that they could do it alone the next time. [Your real way, for example: a call with a shared screen, or a short guide with one command per step.] For me, three things are important: plain words, one step at a time, and after each step I say what the person should see. [The result: they could do it alone, or there were fewer questions.] I think that people trust you when you take their question seriously. A question that is easy for me can stop the work of somebody else for a whole day.",
            basis: "work", own: "One real person or team is enough. A small, true story is better than a big, general one." },
          { id: "lp-angry", imp: "more", q: "You do not know the answer, and the customer is getting angry. What do you do?",
            a: "I stay calm, and I tell the truth. First I listen, and I repeat the problem in my own words, so that the customer knows that I understood it, and also what it costs them. Then I say honestly: \"I don't know the reason yet. This is what I know, this is what I check next, and I will write to you again at three o'clock.\" And I do write at three o'clock, even if I have nothing new. If the service is down, I look for a way to bring it back first, and I search for the cause later. If I see that I need help, I bring in a colleague early, and I give them all the facts, so that the customer does not have to tell the story again. I never guess and call it an answer, because one wrong promise costs more trust than \"I don't know yet\". I supported many users at Volvo Cars, and I would treat this customer in the same way: respect first, and then a clear next step.",
            basis: "work" },
          { id: "lp-mistake", imp: "more", q: "Tell me about a mistake that you made.",
            a: "[Choose a real mistake with a small or medium effect. Do not choose one that sounds like a strength.] The mistake was mine: [what you did, in one sentence]. The effect was [who was affected, and for how long]. I saw it when [how you noticed it]. I told [who] at once, before they found it themselves, and I said what I was doing about it. First I repaired the damage: [your steps]. Then I asked why it was possible at all, and I changed that: [for example a check, a test, or a second pair of eyes before a change]. Since then [what is different today]. What I learned is that it is better to say \"this was my mistake\" in the first minute than on the second day.",
            basis: "frame", own: "This is only a frame, because no mistake is in your notes. Write your own example before the interview. It fits Earn Trust: Amazon says that leaders are \"vocally self-critical\"." }
        ] }
    ]
  };
})();
