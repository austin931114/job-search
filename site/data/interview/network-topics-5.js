// Networking interview guide, part 6: OSPF, an office firewall that blocks something, and the wire order of a network cable.
// Written 2026-12-24. Cloud support candidates and a system administrator candidate report these questions.
// Each fact was read on the linked page that day. The wire order comes from a fiber and cable association and from Wikipedia,
// because the standard itself costs money.
(function () {
  var G = window.INTERVIEW.network;
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "g5-ospf": { t: "RFC 2328: OSPF version 2", u: "https://www.rfc-editor.org/rfc/rfc2328.html" },
    "g5-frr": { t: "FRRouting: OSPF, its timers, costs and commands", u: "https://docs.frrouting.org/en/latest/ospfd.html" },
    "g5-junos": { t: "Juniper: OSPF overview", u: "https://www.juniper.net/documentation/us/en/software/junos/ospf/topics/topic-map/ospf-overview.html" },
    "g5-pf": { t: "pfSense: troubleshoot firewall rules", u: "https://docs.netgate.com/pfsense/en/latest/troubleshooting/firewall.html" },
    "g5-pan": { t: "Palo Alto Networks: security policy, and the order of the rules", u: "https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/policy/security-policy" },
    "g5-pantest": { t: "Palo Alto Networks: test which rule traffic matches", u: "https://docs.paloaltonetworks.com/pan-os/11-1/pan-os-admin/policy/test-policy-rule-traffic-matches" },
    "g5-foa": { t: "Fiber Optic Association: T568A, T568B, crossover and split pairs", u: "https://www.foa.org/tech/ref/premises/term.html" },
    "g5-568": { t: "Wikipedia: ANSI/TIA-568, with the table of the pins", u: "https://en.wikipedia.org/wiki/ANSI/TIA-568" },
    "g5-gbe": { t: "Wikipedia: Gigabit Ethernet over copper", u: "https://en.wikipedia.org/wiki/Gigabit_Ethernet" },
    "g5-mdix": { t: "Wikipedia: Auto MDI-X", u: "https://en.wikipedia.org/wiki/Medium-dependent_interface" },
    "g5-ethtool": { t: "man page: ethtool, with the cable test", u: "https://man7.org/linux/man-pages/man8/ethtool.8.html" }
  });
  G.topics = (G.topics || []).concat([
    { id: "ospf", group: "conn", imp: "less", title: "OSPF: how routers in a company find the best path",
      why: "A question list for cloud support engineers has it, dated 2024. The bigger chance to need it is a data center or a network job.",
      what: "**OSPF** (Open Shortest Path First) is a routing protocol for the network inside one company. Each router tells the others which links it has and what they cost. So all routers have the same map, and each one works out its own shortest paths. [[g5-ospf]]",
      table: { head: ["", "OSPF", "BGP"],
        rows: [
          ["Where", "Inside one company", "Between companies, and to a cloud over VPN or Direct Connect"],
          ["What a router learns", "The whole map of its area", "Paths to networks, from its neighbors"],
          ["How it picks", "Lowest total cost", "Rules that the company sets, such as the shorter path"],
          ["Finds neighbors", "By itself, with hello packets", "Somebody enters each neighbor"]
        ] },
      more: [
        { title: "What happens, step by step", steps: [
          "Routers send hello packets on each link and find their neighbors.",
          "Neighbors compare what they know, and copy what's missing.",
          "Each router sends the list of its links to all others in the area. That's the map.",
          "Each router puts itself at the start, and works out the cheapest path to every network (Dijkstra's algorithm). [[g5-junos]]",
          "If a link breaks, the news goes to all routers, and they work out the paths again."
        ] },
        { title: "Two neighbors don't connect: compare these on both sides", items: [
          "**Hello and dead times.** They must be the same. Common values are 10 and 40 seconds. [[g5-ospf g5-frr]]",
          "**Area number and subnet mask.** [[g5-ospf]]",
          "**The password,** if one is set.",
          "**MTU,** the largest packet size. If it differs, they see each other but hang while they copy the map. [[g5-ospf]]",
          "**A firewall between them.** OSPF is its own protocol, number 89. It isn't TCP or UDP, so it has no port. [[g5-ospf]]"
        ] },
        "**Cost.** A lower cost wins. In the free router software FRR, the cost comes from the speed: 100 Mbit/s divided by the speed of the link. So 100 Mbit/s, 1 Gbit/s and 10 Gbit/s all have cost 1, until you raise the reference. Do that on every router. [[g5-frr]]",
        "**Areas.** A large network is split into areas, so each map stays small. All areas connect to area 0, the backbone. [[g5-ospf]]"
      ],
      breaks: [
        "**\"OSPF takes the path with the fewest routers.\"** That's RIP. OSPF adds up costs.",
        "**\"OSPF runs in a VPC.\"** AWS route tables don't speak it. For a VPN or Direct Connect to AWS, you need BGP or fixed routes.",
        "**Opening TCP port 89.** 89 is the protocol number, not a port."
      ],
      checks: [
        "**Link state:** Which links a router has, and if they're up.",
        "**Area 0:** The backbone that joins the other areas.",
        "**Dead time:** No hello for this long, and the neighbor counts as gone.",
        "**Cost:** A number per link. The path with the lowest sum is used."
      ],
      next: [
        { q: "Two paths have the same cost. What happens?", a: "The router can use both and share the traffic between them. The standard allows that. [[g5-ospf]] It's useful, but a capture at one place then shows only a part of the traffic." },
        { q: "Why not use OSPF on the internet?", a: "Every router needs the whole map of its area, and the internet is far too big. And companies don't want to show each other their network. They want rules about who may use which path, and that's what BGP does." },
        { q: "A link goes up and down every minute. What does OSPF do?", a: "Each change goes to all routers in the area, and they work out the paths again. So one bad cable can disturb many people. I'd shut that link down, so traffic stays on the other path, and then repair it." }
      ],
      q: "What is OSPF, and how does it find the best path?",
      a: "OSPF is a routing protocol for the inside of a company network. Think of a map. Each router tells all the others which links it has, and what each link costs. A fast link has a low cost. So in the end, every router has the same map, and each one works out the cheapest path from itself to every network. If a link breaks, the routers tell each other within seconds, and they work it out again. Routers find each other with small hello packets. If two of them don't become neighbors, I compare both sides: the timers, the area, the subnet mask, the password and the packet size. In a big company, the network is split into areas, and area zero connects them. It's different from BGP. BGP connects different companies, and it's about rules, not only about the shortest path. That's also why a VPN to AWS uses BGP and not OSPF.",
      short: "OSPF is a routing protocol for the inside of a company network. Each router tells the others which links it has and what they cost. So every router has the same map, and works out the cheapest path from itself. If a link breaks, they work it out again. If two routers don't become neighbors, I compare timers, area, mask and packet size. BGP is for paths between companies, and for a VPN to AWS.",
      points: ["**Inside one company.** BGP is for paths between companies.", "**Same map for all.** Each router shares its links and their costs.", "**Lowest cost wins.** Not the fewest routers.", "**A link breaks.** The news goes around, and every router works out new paths.", "**Neighbors must match.** Timers, area, mask, password and packet size."],
      basis: "know", s: "g5-ospf g5-frr g5-junos" },

    { id: "fwoffice", group: "see", imp: "more", title: "The office firewall causes a problem: find it and fix it",
      why: "A system administrator candidate reported it in 2024. It's also a daily case in IT support: \"it worked yesterday\", and somebody changed a rule.",
      what: "First you prove that it's the firewall. Its log shows if the connection was blocked, and by which rule. Then you change one rule, as small as possible, and you test it.",
      table: { title: "What the log tells you", head: ["You see", "It means", "Next step"],
        rows: [
          ["Blocked, with a rule name", "That rule stops it", "Check if the rule is right, then add a small exception"],
          ["Allowed, but no answer comes back", "The firewall let it through", "Look at the server, or at the way back"],
          ["Nothing at all", "The traffic doesn't get there, or this rule doesn't log", "Check DNS, the route and the log setting"],
          ["Allowed by another rule than you expect", "The order of the rules", "Move the special rule in front of the general one"]
        ] },
      more: [
        { title: "Step by step", steps: [
          "Get the facts: who, from which address, to which address and port, since when. Does it work from home or from a phone?",
          "Ask what changed yesterday: a rule, an update, a new server address.",
          "Test from the user's PC: the name first, then the port, for example with `Test-NetConnection app.example.com -Port 443`.",
          "Look in the firewall log at that minute, for that address.",
          "Find the rule. Most firewalls go from the first rule to the last, and the first match decides. [[g5-pan]]",
          "Make a small rule: this source, this destination, this port. Write down why, and until when.",
          "Test with the user, and check that the rest still works."
        ] },
        { title: "Mistakes in rules that happen often", items: [
          "TCP chosen, but the service needs UDP. [[g5-pf]]",
          "A source port was set. The PC picks a new one each time, so leave it at any. [[g5-pf]]",
          "The rule has the public address, but the firewall already changed it to the private one. [[g5-pf]]",
          "The rule is on the wrong interface. [[g5-pf]]",
          "A new block rule, and old connections still run. The firewall remembers them until they end or somebody clears them. [[g5-pf]]"
        ] },
        "**Tools.** Many firewalls can tell you which rule a connection would match, without real traffic. Palo Alto Networks calls it a policy match test. [[g5-pantest]] A packet capture on both sides of the firewall settles it: the packet goes in, and does it come out?"
      ],
      breaks: [
        "**Turning the firewall off to test.** The whole office is open then. Test one address with one rule.",
        "**A rule that allows everything.** It fixes the ticket and stays for years.",
        "**Blaming the firewall without a log line.** Often it's DNS, a certificate or the server.",
        "**Changing a rule without a note.** The next person can't tell why it's there."
      ],
      checks: [
        "**Stateful:** The firewall remembers a connection, so the answer may come back without a second rule.",
        "**NAT:** The firewall changes an address, for example from private to public.",
        "**Implicit deny:** What no rule allows is blocked.",
        "**Change window:** The agreed time for a risky change."
      ],
      next: [
        { q: "The log shows that it's allowed, but it still doesn't work.", a: "Then I leave the rule alone. I check if the server gets the packet and if its answer takes the same way back. If the answer goes around the firewall, the connection breaks. A web filter, a TLS inspection or the server's own firewall can also stop it." },
        { q: "The director wants all sites open, now.", a: "I'd ask which site and for what, and open that one for that person, if our rules allow it. If they don't, I say who can decide, and I bring that person the request with the risk. I don't open everything." },
        { q: "You don't manage the firewall yourself.", a: "Then I send the network team what they need: source, destination, port, time of a failed try, and what I've tested. With that, they find the log line in a minute." },
        { q: "How do you prevent it next time?", a: "Every rule has an owner, a reason and a date for review. Changes happen in an agreed time, with a test list and a way back. After a change, somebody checks the block log for new entries." }
      ],
      q: "The firewall causes a problem in the office. How do you find it and fix it?",
      a: "First I want to know if it really is the firewall. I ask who has the problem, which site or program it is, and since when. And I ask what changed. Then I test from the user's PC. Does the name resolve, and does the port answer? With the time and the address of the user, I look in the firewall log. If I see a block, the log shows me the rule. If the connection was allowed, I look at the server instead. Say a rule blocks it. I check if that's on purpose. If the program is needed for work, I add a small rule: this group of users, this destination, this port. I put it in front of the general block, because the first rule that fits decides. Then the user tests, and I check that nothing else broke. I write down what I changed, why, and who approved it. What I never do is turn the firewall off or allow everything, only to close the ticket faster.",
      short: "First I check that it really is the firewall. I ask who, which site or program, and what changed. I test the name and the port from the user's PC, and then I look in the firewall log at that minute. A block shows me the rule. If the block is wrong, I add a small rule for that source, destination and port, and test with the user. I never open everything.",
      points: ["**Facts first.** Who, where to, which port, since when, and what changed?", "**Prove it with the log.** Blocked, allowed or nothing there: each one means something else.", "**Order matters.** On most firewalls, the first rule that fits decides.", "**Small fix.** One source, one destination, one port, with a reason and an owner.", "**Never open everything.** Test with the user, and write the change down."],
      basis: "know", s: "g5-pf g5-pan g5-pantest" },

    { id: "cable", group: "found", imp: "less", title: "The wires in a network cable: T568A and T568B",
      why: "A question list for cloud support engineers has it, dated 2023. In a data center or a school IT job, you may have to make a cable, too.",
      what: "A network cable has eight wires in four twisted pairs. There are two orders: **T568A** and **T568B**. Both work the same. The only rule is to use the same order at both ends. [[g5-foa g5-568]]",
      table: { title: "Pin 1 to 8, with the clip facing away from you", head: ["Pin", "T568B", "T568A"],
        rows: [
          ["1", "white-orange", "white-green"], ["2", "orange", "green"], ["3", "white-green", "white-orange"], ["4", "blue", "blue"],
          ["5", "white-blue", "white-blue"], ["6", "green", "orange"], ["7", "white-brown", "white-brown"], ["8", "brown", "brown"]
        ] },
      more: [
        "**An easy way to remember it.** Only green and orange change places. Blue and brown stay. [[g5-foa]]",
        { title: "What a wrong cable does", head: ["Fault", "What you see"],
          rows: [
            ["One end A, the other end B", "A crossover cable. Old devices needed it between two switches. New ones mostly sort it out by themselves [[g5-mdix]]"],
            ["One wire of pair 4 is broken", "Fast Ethernet (100 Mbit/s) works, because it uses two pairs. Gigabit needs all four [[g5-gbe]]. Some devices then go down to 100 Mbit/s, and others get no link"],
            ["Split pair: right pins, but wires from two pairs", "A simple tester shows green. The link has errors, because the twist no longer protects the signal [[g5-foa]]"]
          ] },
        { title: "Is it the cable?", steps: [
          "Look at the link light, and at the speed. On Linux: `ethtool eth0`.",
          "Swap the cable with one that works. That takes a minute.",
          "Try another port on the switch.",
          "If it's a cable in the wall, test it with a cable tester, or with `ethtool --cable-test eth0` if the network card can do it. [[g5-ethtool]]"
        ] }
      ],
      breaks: [
        "**Mixing A and B in one building.** Look at what's on the wall sockets, and use the same.",
        "**Pairs side by side on 3 and 4.** In T568B, the green pair is on 3 and 6. That's where most split pairs come from.",
        "**Untwisting too much.** Keep the twist up to the plug."
      ],
      checks: [
        "**RJ45:** The usual name for the plug with eight contacts.",
        "**Patch cable:** The short cable between a device and a socket or a switch.",
        "**Crosstalk:** One pair disturbs another one."
      ],
      next: [
        { q: "Do you use A or B?", a: "I'd look at the sockets and at the patch panel in the building, and use the same one. If it's a new site, I'd ask for the company's standard. What matters is that both ends are the same." },
        { q: "A PC gets only 100 Mbit/s on a gigabit switch.", a: "Gigabit needs all four pairs, so I think of one broken wire first. I swap the patch cable, then try another port. After that, I check the speed setting on both sides. One side may be fixed to 100." },
        { q: "Why are the wires twisted?", a: "Noise from outside hits both wires of a pair in the same way, and the receiver looks only at the difference. So most of the noise goes away. A split pair breaks that." }
      ],
      q: "Which order do the wires in an Ethernet cable have?",
      a: "There are eight wires in four pairs, and two standard orders. I'll take T568B. Pin one is white-orange, then orange, white-green, blue, white-blue, green, white-brown and brown. T568A is the same, but orange and green change places. Neither one is faster. What counts is that both ends have the same order, and that you use the one that's already in the building. If the ends are different, it's a crossover cable. You needed that in the past to connect two switches, but most devices today don't care. In practice, I'd care more about the signs of a bad cable. If a PC gets only a hundred megabits on a gigabit port, one of the four pairs may be broken, because gigabit needs all of them. I'd swap the cable first, because that's quick, and then try another port. For a cable in the wall, I'd use a tester.",
      short: "There are two standard orders. T568B goes white-orange, orange, white-green, blue, white-blue, green, white-brown, brown. In T568A, orange and green change places. Both work the same, so I use the one that's already in the building, and the same order at both ends. If a PC gets only 100 megabits on a gigabit port, I think of a broken pair, because gigabit needs all four. Then I swap the cable first.",
      points: ["**T568B.** White-orange, orange, white-green, blue, white-blue, green, white-brown, brown.", "**T568A.** The same, but orange and green change places.", "**Same at both ends.** Use the order that the building already has.", "**Only 100 Mbit/s?** Maybe one pair is broken. Gigabit needs all four.", "**Swap first.** Another cable, then another port, then a tester."],
      basis: "know", s: "g5-foa g5-mdix g5-568 g5-gbe g5-ethtool" }
  ]);
})();
