// Networking interview guide, part 4: how TCP finds its speed. Written 2026-12-23.
// Why it was added: 13 of 28 networking exams of universities ask about TCP, and the guide only named the congestion window.
// No interview report in the question banks names it, so it is tagged Less important. Record:
// research/59-exam-and-course-questions-2026-12-23.md. Every fact was read on the linked page that day.
(function () {
  var G = window.INTERVIEW.network;
  G.sources = G.sources || {};
  Object.assign(G.sources, {
    "x59-rfc5681": { t: "RFC 5681: TCP congestion control", u: "https://www.rfc-editor.org/rfc/rfc5681.html" },
    "x59-rfc9438": { t: "RFC 9438: CUBIC, the default in Linux and Windows", u: "https://www.rfc-editor.org/rfc/rfc9438.html" },
    "x59-rfc9002": { t: "RFC 9002: QUIC loss detection and congestion control", u: "https://www.rfc-editor.org/rfc/rfc9002.html" },
    "x59-rfc8085": { t: "RFC 8085: how a program should use UDP", u: "https://www.rfc-editor.org/rfc/rfc8085.html" },
    "x59-bandwidth": { t: "EC2: network bandwidth of an instance", u: "https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/ec2-instance-network-bandwidth.html" },
    "x59-s3conf": { t: "AWS CLI: settings for S3 transfers", u: "https://docs.aws.amazon.com/cli/latest/topic/s3-config.html" }
  });
  G.topics = G.topics.concat([
    { id: "tcprate", group: "found", imp: "less", title: "How TCP finds its speed: flow control and congestion control",
      terms: ["tcp", "handshake", "udp"],
      what: "TCP has two brakes. **Flow control** protects the receiver, which says how much it can still take (the receive window). **Congestion control** protects the network: the sender keeps a limit of its own (the congestion window). At each moment, the smaller one counts. [[x59-rfc5681]]",
      why: "TCP is the network topic that candidates for cloud support report most, and courses ask for these two brakes again and again. They also explain a common case: one copy is slow on a fast line.",
      table: { head: ["Phase", "When", "What happens to the congestion window"], rows: [
        ["Slow start", "At the beginning, and after a timeout", "It starts with a few packets and about doubles with each round trip [[x59-rfc5681]]"],
        ["Congestion avoidance", "Once it passes a threshold", "It grows by about one packet per round trip in classic TCP [[x59-rfc5681]]"],
        ["Fast retransmit", "The same confirmation came three more times", "The missing packet is sent again at once, and the window shrinks [[x59-rfc5681]]"],
        ["Timeout", "Nothing comes back", "It falls to one packet, and slow start begins again [[x59-rfc5681]]"]
      ] },
      q: "How does TCP know how fast it may send?",
      short: "The sender obeys two limits, and the smaller one counts. The receiver says how much it can still take. That's flow control. The sender also guesses how much the network can carry. That's congestion control: it starts small, grows fast, then slowly, and cuts back when packets get lost. So on a long path, or one that loses packets, a single connection stays slow even when the line is fast.",
      points: [
        "There are two limits, and the smaller one counts.",
        "Flow control: the receiver says how much it can still take.",
        "Congestion control: the sender starts small, grows, and cuts back after a loss.",
        "The speed of one connection is about the window divided by the round trip.",
        "Several connections at once make better use of a long path."
      ],
      a: "There are two limits, and the sender obeys the smaller one. The first comes from the receiver. With every confirmation it says how much more it can take. If the program there reads too slowly, this window shrinks, down to zero, and the sender has to wait. That's flow control. The second limit is the sender's own guess of what the network can carry, the congestion window. It starts with a few packets and grows fast, about double with each round trip. That's called slow start. After a certain point it grows only a little per round trip. When a packet gets lost, TCP takes it as a sign that the path is full. It sends the packet again and makes the window smaller, by about 30 percent with the default in Linux. So the speed of one connection is roughly the window divided by the round-trip time. That's why a copy to a far Region can be slow on a fast line, and why a little packet loss hurts so much. I'd look at it with ss -ti, which shows the window and the round trip.",
      basis: "know",
      breaks: [
        "**One connection on a long path.** With a window of 1 MB and a round trip of 100 ms, it can't pass 10 MB per second, whatever the line can do. Use several at once. For large files in S3, the AWS CLI does that by itself. [[x59-s3conf]]",
        "**A few lost packets.** After each loss, the window shrinks to about 70 percent with CUBIC, the default in Linux and Windows. On a long path it takes many round trips to grow back. [[x59-rfc9438]]",
        "**A receiver that reads too slowly.** Its window goes to zero, and the sender stops. The network is fine. Look at the program there. [[rfc-9293]]",
        "**A limit of AWS.** One connection gets up to 5 Gbps, unless both instances are in the same cluster placement group or use ENA Express. [[x59-bandwidth]]"
      ],
      checks: [
        "`ss -ti dst 203.0.113.10`: `cwnd` is the congestion window in packets, and `rtt` is the round trip in milliseconds. [[man-ss]]",
        "`iperf3` with one connection, then with ten. If ten together are much faster, the path has room, and the window holds back the single one."
      ],
      next: [
        { q: "How does the sender notice that a packet was lost?",
          a: "In two ways. If later packets still arrive, the receiver confirms the last one in order again and again. After three of these repeats, the sender sends the missing packet at once. That's fast retransmit. If nothing comes back, a timer runs out. Then it starts again with a window of one packet, so this case costs much more time. [[x59-rfc5681]]" },
        { q: "A capture shows a zero window. Is the network slow?",
          a: "No, the receiver is. Its buffer is full, because the program there doesn't read fast enough. The sender stops and asks from time to time whether there's room again. I'd look at the receiving program: its CPU, its disk, or what it waits for. [[rfc-9293]]" },
        { q: "Does UDP slow down by itself too?",
          a: "No. UDP has neither window, so the program has to take care of it. QUIC, which carries HTTP/3, runs over UDP and brings its own congestion control. [[x59-rfc8085 x59-rfc9002]]" }
      ] }
  ]);
})();
