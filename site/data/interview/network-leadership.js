// Networking interview guide, part 6: Leadership Principle questions that fit a networking and support interview.
// Text in [square brackets] is a blank that only the owner can fill in. Nothing in these answers is invented experience.
(function () {
  var G = window.INTERVIEW.network;
  G.leadership = {
    intro: "Amazon mixes these questions with the technical ones. Its own guide asks for real examples in the STAR form: situation, task, action, result. Say \"I\", not \"we\", and give a number when you have one. [[man-lpguide]]",
    tip: "Prepare many different stories, because each interviewer asks for some. A candidate who was hired in 2025 was told to have 12 to 16, and writes that the same story twice costs points. Fill every blank in [brackets] with the truth before the interview, and delete what you cannot fill. Check every other sentence too: it must be how it really was.",
    items: [
      {
        id: "dive",
        imp: "less",
        name: "Dive Deep",
        official: "Leaders \"stay connected to the details\" and \"are skeptical when metrics and anecdote differ\". [[man-lp]]",
        plain: "Go to the real cause. Follow the packet, step by step, until a fact explains the symptom.",
        qs: [
          {
            id: "nlp-l2",
            imp: "less",
            q: "Tell me about a time when the facts did not match what people told you.",
            a: "At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. In one case people told me that [what they said, for example \"the VPN is down\"]. [What you asked first. For example: who has the problem, since when, and what still works.] The answers showed [the fact that did not fit, for example \"only one group of users was affected\"]. So the cause was not [the first guess]. It was [the real cause]. I [what you did, and how you told the users]. The result was [a number or an effect]. What I take from such a case: a report is a symptom, not a cause. I put one good case and one bad case next to each other and look for the difference.",
            basis: "frame",
            own: "This is a frame. Use it only with a real case.",
            s: "man-lp man-lpguide"
          }
        ]
      },
      {
        id: "customer",
        imp: "more",
        name: "Customer Obsession",
        official: "Leaders \"start with the customer and work backwards\". [[man-lp]]",
        plain: "Start with what the customer cannot do right now, not with the technology.",
        qs: [
          {
            id: "nlp-l3",
            imp: "more",
            q: "How do you keep the user's view when you support many people?",
            a: "At Volvo Cars I supported more than 1,000 platform users with VPN, sign-in and network problems. For them it is never \"a network problem\". It is \"I cannot work\". So I start with the thing that they need to do, not with the technology. If somebody cannot open one tool, I test that tool, not the VPN in general. And I say when they will hear from me again, even if I have no answer yet. One case that I remember is [one user or team, what they could not do, and what you did]. The result was [how fast it was solved, or what you changed so that it did not come back]. With so many users, one more question matters: how many others have the same problem and did not write to me? If the answer is \"many\", I fix the cause and not only the ticket.",
            basis: "frame",
            own: "Add one real user story. It makes the whole answer believable.",
            s: "man-lp man-lpguide"
          },
          {
            id: "nlp-l4",
            imp: "less",
            q: "A customer is under pressure and wants to open a security group to the whole internet. What do you do?",
            a: "I take the pressure seriously, because something is not working for them. But I do not simply say yes. I explain the risk in one sentence: open to everyone means that anyone on the internet can try to get in. Then I offer something that is just as fast. We allow only the address that needs it, for example the range of their office. If they do not know the address, the flow logs show it, because rejected connections are in there. It is their account, so it is their decision. If they still want to open it, I suggest one port only and a fixed time to close it again. I write that down in the case. I understand both sides. Such a rule slows you down, and it is there for a reason.",
            basis: "know",
            own: "This one is a \"what would you do\" question, so you do not need a past story.",
            s: "man-lp vpc-security-group-rules vpc-flow-logs-records-examples"
          }
        ]
      },
      {
        id: "bias",
        imp: "more",
        name: "Bias for Action",
        official: "\"Many decisions and actions are reversible and do not need extensive study.\" [[man-lp]]",
        plain: "Be fast when you can go back, and careful when you cannot.",
        qs: [
          {
            id: "nlp-l5",
            imp: "more",
            q: "Tell me about a decision that you made quickly, without knowing everything.",
            a: "At Proptimal I am a freelance tech lead. The app runs on Render, and Cloudflare is in front of it for DNS and the CDN. [Say who made this choice, what was compared and how long it took.] This is a choice that is easy to undo. If Render does not fit any more, I can deploy the app somewhere else and change the DNS record. So a quick decision costs little here. The result: [the site went live after how many days, and how it runs now]. I treat decisions that I cannot undo in another way. The address range of a network is one of them. If it overlaps with another network, the repair is painful. There I take the time to ask first. So my rule is: fast when I can go back, careful when I cannot.",
            basis: "frame",
            own: "Use it only if you had a part in this choice, and say which part.",
            s: "man-lp man-lpguide"
          },
          {
            id: "nlp-l6",
            imp: "more",
            q: "A customer's production site is down. What do you do in the first ten minutes?",
            a: "First I find out how big it is. Is it everyone or only some users? Since when? What changed just before? Then I tell the customer that I am on it, and when they will hear from me again. Next I walk the path quickly, with one check at each step. Does the name resolve? Does the port answer? Are the targets healthy? What does the app's log say? That takes a few minutes and shows me the area. If it started with a change, I suggest that we undo the change now, before we know every detail. The customer must be back online first. But I save the logs before that, because we need them later. If I am stuck, I bring in a colleague early and say what I have already ruled out. When the site is back, we look for the real cause in peace, and we agree on how to stop it from happening again.",
            basis: "know",
            own: "Say the order out loud: size, message, path, undo, help, cause.",
            s: "man-lp alb-load-balancer-troubleshooting"
          }
        ]
      },
      {
        id: "trust",
        imp: "more",
        name: "Earn Trust",
        official: "Leaders \"listen attentively, speak candidly, and treat others respectfully\". [[man-lp]]",
        plain: "Say what you know, what you think and what you do not know.",
        qs: [
          {
            id: "nlp-l8",
            imp: "more",
            q: "How deep is your networking knowledge? Please be honest.",
            a: "I am solid on the path of a request, and I am still learning about large company networks. What I have done: I supported more than 1,000 platform users at Volvo Cars with VPN, sign-in and network problems. I worked with Azure Kubernetes there. I ran a web service in containers on EC2. And the site I work on at Proptimal is behind Cloudflare. What I have not done: I have not run a transit gateway, BGP or Direct Connect in production. I know what they do, how they fail and where to look first. I check the details in the documentation. What I bring is a method. I follow the packet. I compare a good case with a bad case. And I say clearly what I know and what I only assume. If a case needs somebody who knows BGP better than I do, I bring that person in early, and I stay on the case to learn.",
            basis: "bridge",
            own: "Do not make yourself smaller than you are. Say the first part with the same energy as the second.",
            s: "man-lp"
          }
        ]
      },
      {
        id: "backbone",
        imp: "less",
        name: "Have Backbone; Disagree and Commit",
        official: "Leaders \"respectfully challenge decisions when they disagree\". [[man-lp]]",
        plain: "Disagree before the decision, with facts. After it, there is only one plan.",
        qs: [
          {
            id: "nlp-l9",
            imp: "less",
            q: "Tell me about a time when you disagreed with a decision.",
            a: "In [the project], [the person or team] wanted to [their plan]. I saw a risk: [the risk in one sentence]. [When and how you said it.] [The facts that you showed.] [The other way that you offered.] The decision was [what was decided]. [What you did after the decision to make it a success.] The result was [a number or an effect]. What matters to me: I disagree before the decision, with facts and with respect. After the decision, there is only one plan, and it is mine as well.",
            basis: "frame",
            own: "You did not ask for this principle. It is here because it was the weakest one in your practice runs. It needs a real case of yours.",
            s: "man-lp man-lpguide"
          }
        ]
      }
    ]
  };
})();
