# Course exam questions: networking and distributed systems

Researched 2026-12-23. Every row is a paraphrase of a question on a publicly posted exam with a published solution. Picking questions "an interviewer could ask" is my judgment, not a finding about real interviews: no interview reports were read for this note.

## Questions

In the "wrong answer" column, **Official** means the published solution itself warns about it or explains why it is wrong. **Tempting** means it is my own reading of the choices or of the likely mistake; the solution does not say it. None of these files reports how many students got an item wrong. The CS 168 files label some solutions drafts that may contain errors.

For Spring 2024 CS 168 and for MIT 6.1800, many answers are marked bubbles or circles that do not survive text extraction. I read those from page images.

| id | tag | question, paraphrased | right answer in one line | what students get wrong / tempting wrong answer | course, exam, year | URL |
|---|---|---|---|---|---|---|
| NET-01 | net-url | List the protocols a freshly joined laptop uses, in order, to load an https page. | DHCP, ARP for the router, DNS, TCP SYN, TLS, HTTP. | Tempting: forgetting DHCP and ARP, or ARPing for the far web server. | Stanford CS 144, final, Spring 2023 | https://cs144.github.io/exams/sp23_final-ans.pdf |
| NET-02 | net-url | Order these packets when a browser opens a site with empty caches: ARP, DNS, SYN, SYN-ACK, ACK, request, response. | ARP for router, DNS, three-way handshake, HTTP request, response. | Tempting: sending DNS before knowing the router's MAC address. | Stanford CS 144, final, Fall 2021 | https://cs144.github.io/exams/21fa-final-ans.pdf |
| NET-03 | net-url | Which comes first when visiting an HTTPS site: DNS lookup, TCP handshake or TLS handshake? | DNS, then TCP, then TLS (TLS over TCP). | Tempting: TLS before TCP. | Berkeley CS 168, final, Spring 2026 | https://assets.cs168.io/exam/cs168-sp26-final-sols.pdf |
| NET-04 | net-url | A browser types one URL. How many HTTP requests does it send? | One or more, because the HTML can trigger more. | Official: the DNS lookup is not an HTTP request. T: exactly one. | Berkeley CS 168, final, Spring 2026 | https://assets.cs168.io/exam/cs168-sp26-final-sols.pdf |
| NET-05 | net-url | With persistent connections or pipelining, does loading a page need exactly one TCP handshake? | No. Resources on other servers need their own connections. | Tempting: true. (The exam's one-connection-per-server model is simpler than real browsers.) | Berkeley CS 168, final, Spring 2026 | https://assets.cs168.io/exam/cs168-sp26-final-sols.pdf |
| NET-06 | net-url | A host has just joined and knows nothing. Which header fields of an HTTP request to a remote host can it already fill? | Own IP and MAC, a source port, destination port 80. Not destination IP or MAC. | Tempting: assuming it knows the server's MAC. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-07 | net-dns | Where does a host send its first query for a site's address: root, TLD, authoritative or local resolver? | Its configured local resolver. | Tempting: the root server. | Berkeley CS 168, final, Spring 2024 | https://assets.cs168.io/exam/cs168-sp24-final-sols.pdf |
| NET-08 | net-dns | How does a host learn its DNS resolver's address? | DHCP gives it with the address and default router. | Tempting: ARP or DNS itself. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-09 | net-dns | With empty caches, how many DNS packets resolve a name four levels deep through a recursive resolver? | One query and reply with the client, plus one pair per zone asked. | Tempting: counting only the queries, or forgetting the client's pair. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-10 | net-dns | After resolving one host, how many servers must the caching resolver ask for a sibling host in the same zone? | One: that zone's server. | Official: not zero, because only the other host's record is cached. | MIT 6.1800, Exam 1, Spring 2023 | https://web.mit.edu/6.1800/www/assignments/old_exams/s23_1.pdf |
| NET-11 | net-dns | A resolver asks the .com server about a deep name and gets an IP address back. Whose is it? | The next zone's name server (a referral), not the web server. | Tempting: the address of the target host. | MIT 6.1800, Exam 1, Spring 2023 | https://web.mit.edu/6.1800/www/assignments/old_exams/s23_1.pdf |
| NET-12 | net-dns | Your only recursive resolver goes down. Can you still reach a popular site? | Not enough information: the local cache may already hold it. | Official: cache decides. T: a flat no. | Berkeley CS 168, final, Summer 2025 | https://assets.cs168.io/exam/cs168-su25-final-sols.pdf |
| NET-13 | net-dns | Which name servers can answer authoritatively for a host in a zone: root, TLD, the zone's own, a child zone's? | Only the zone's own servers. Parents have delegated; children cannot answer upward. | Tempting: the TLD or a subdomain's server. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-14 | net-dns | A zone's two name server IPs, or its single one: does either prove anycast is or is not used? | No. Any one IP can be announced from many machines or just one. | Official: both inferences are false. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-15 | net-dns | How many physical DNS root servers are there? | Far more than 13: 13 names, shared by anycast across many machines. | Official: the 13 are names and addresses, not machines. | Berkeley CS 168, final, Spring 2025 | https://assets.cs168.io/exam/cs168-sp25-final-sols.pdf |
| NET-16 | net-dns | Which server must change when a site's host address changes? When a TLD gains a name server? | The host's own zone; for a TLD server, the root. | Tempting: the TLD for a host record. | Berkeley CS 168, final, Spring 2025 | https://assets.cs168.io/exam/cs168-sp25-final-sols.pdf |
| NET-17 | net-dns | Why must a name with a CNAME have no other records? | Otherwise two aliases could give different answers. | Official: one name with two IPs is legal; two names sharing an IP is legal. | Berkeley CS 168, final, Spring 2026 | https://assets.cs168.io/exam/cs168-sp26-final-sols.pdf |
| NET-18 | net-dns | How would you spread a site's traffic across several CDN hosts using DNS? | Answer the site name with a CNAME to a randomly chosen CDN host. | Tempting: an NS record, or the CNAME written backwards. | Berkeley CS 168, final, Spring 2026 | https://assets.cs168.io/exam/cs168-sp26-final-sols.pdf |
| NET-19 | net-dns | Does DNSSEC encrypt queries or protect your server from botnet floods? | No. It signs records so answers can be authenticated. | Tempting: that DNSSEC encrypts requests. | MIT 6.1800, Exam 2, Spring 2024 | https://web.mit.edu/6.1800/www/assignments/old_exams/s24_2.pdf |
| NET-20 | net-dns | Which transport do DNS, DHCP and ARP use? | DNS and DHCP typically UDP; ARP uses neither UDP nor IP. | Tempting: ARP over UDP. | Berkeley CS 168, final, Spring 2024 | https://assets.cs168.io/exam/cs168-sp24-final-sols.pdf |
| NET-21 | net-tcp | Fill in the server's reply to a SYN: flags, acknowledgement number, and may it carry data? | SYN and ACK, ack = client seq + 1; it may carry data. | Tempting: acking the client's seq unchanged. | Stanford CS 144, midterm, Spring 2023 | https://cs144.github.io/exams/sp23_midterm-ans.pdf |
| NET-22 | net-tcp | After the first SYN, do all packets in a normal connection carry ACK, and can ACK packets carry data? | Yes and yes. | Tempting: ACK packets are empty. | Berkeley CS 168, final, Spring 2024 | https://assets.cs168.io/exam/cs168-sp24-final-sols.pdf |
| NET-23 | net-tcp | When closing, does each side send its own FIN? | Yes. Active and passive closers both send one. | Tempting: only the side that closes first. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-24 | net-tcp | A receiver gets the same segment twice. How many ACKs does it send, with what number? | Two, both for the next expected byte. | Official: the first ACK may have been lost, so it must answer again. | Berkeley CS 168, final, Spring 2025 | https://assets.cs168.io/exam/cs168-sp25-final-sols.pdf |
| NET-25 | net-tcp | Segments 3 and 4 of 10 are lost. What does the receiver acknowledge after 5 arrives, and after 3 is resent? | Still the last in-order point before 3, then before 4 (cumulative ACK). | Official: it still lacks packet 4. T: acking 5. | MIT 6.1800, Exam 1, Spring 2023 | https://web.mit.edu/6.1800/www/assignments/old_exams/s23_1.pdf |
| NET-26 | net-tcp | What is the difference between flow control and congestion control, and who sets each window? | Receiver window protects the receiver; sender's congestion window protects the network. | Official: your advertised window limits the other side's sending, not yours. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-27 | net-tcp | What goes wrong if a sender uses a huge fixed window? | Receiver and network can both be overrun. | Tempting: it becomes stop-and-wait. | Berkeley CS 168, final, Spring 2025 | https://assets.cs168.io/exam/cs168-sp25-final-sols.pdf |
| NET-28 | net-tcp | What happens to the congestion window on three duplicate ACKs versus a timeout? | Duplicates: roughly halve and fast recover. Timeout: drop to 1, slow start. | Tempting: treating them alike. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-29 | net-tcp | Retransmission timeout set just below the round-trip time, no loss. What happens? | Every packet is resent once, roughly doubling traffic. | Official: not a few extra packets; all of them. | MIT 6.1800, Exam 1, Spring 2024 | https://web.mit.edu/6.1800/www/assignments/old_exams/s24_1.pdf |
| NET-30 | net-tcp | Why does a new connection start in slow start, and what hurts without it? | To find capacity quickly; short transfers suffer most without it. | Tempting: thinking slow start exists to be slow. | MIT 6.1800, Exam 1, Spring 2024 | https://web.mit.edu/6.1800/www/assignments/old_exams/s24_1.pdf |
| NET-31 | net-tcp | How does a long round-trip time affect TCP? | Window grows more slowly in real time; same window gives less throughput. | Official: per-round-trip rules do not change. | Berkeley CS 168, final, Spring 2026 | https://assets.cs168.io/exam/cs168-sp26-final-sols.pdf |
| NET-32 | net-tcp | Are bigger router buffers always good for latency? | No. They cause bufferbloat and delay loss signals. | Official: official solution names bufferbloat. | Berkeley CS 168, final, Summer 2025 | https://assets.cs168.io/exam/cs168-su25-final-sols.pdf |
| NET-33 | net-tcp | How does the OS pick which socket gets an arriving segment when two tabs are open? | Protocol plus source and destination IP and port. | Official: full answer uses both endpoints, not the destination port alone. | Stanford CS 144, midterm, Fall 2021 | https://cs144.github.io/exams/21fa-midterm-ans.pdf |
| NET-34 | net-udp | What do TCP and UDP both provide: reliability, port demultiplexing, congestion control, byte stream? | Of those, only port demultiplexing. | Tempting: picking reliability or congestion control for both. | Berkeley CS 168, final, Spring 2024 | https://assets.cs168.io/exam/cs168-sp24-final-sols.pdf |
| NET-35 | net-udp | True or false: apps on UDP cannot be reliable or congestion controlled. | False. The application or library can add both, as QUIC does. | Official: graders reject 'UDP means unreliable app'. | Stanford CS 144, final, Spring 2023 | https://cs144.github.io/exams/sp23_final-ans.pdf |
| NET-36 | net-udp | You tunnel UDP inside TCP. How does the UDP traffic behave differently? | It gets handshake delay, in-order reliable delivery and TCP's rate limits. | Tempting: nothing changes. | Stanford CS 144, final, Spring 2023 | https://cs144.github.io/exams/sp23_final-ans.pdf |
| NET-37 | net-layers | From outermost inward, what headers does a captured DNS query have? | Ethernet, IP, UDP, DNS. | Tempting: putting the transport header outside, or forgetting the link header. | Stanford CS 144, midterm, Fall 2021 | https://cs144.github.io/exams/21fa-midterm-ans.pdf |
| NET-38 | net-layers | Is the TCP header inside or outside the TLS data? Is it the outermost header? | TLS sits inside TCP's payload; TCP is never outermost. | Official: a lower layer's payload contains the higher layer's header. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-39 | net-http | Which are idempotent: DNS lookup, POST, DELETE, set insert, add 8, set to 8? | All but POST and add 8. | Official: caching or changing answers do not make a read non-idempotent. | Stanford CS 144, midterm, Fall 2021 | https://cs144.github.io/exams/21fa-midterm-ans.pdf |
| NET-40 | net-http | Which header tells a cache how long a response stays fresh? | Cache-Control. | Tempting: Content-Type or a version header. | Berkeley CS 168, final, Spring 2025 | https://assets.cs168.io/exam/cs168-sp25-final-sols.pdf |
| NET-41 | net-http | Difference between a browser cache and a shared proxy cache: who benefits, and does a hit use the network? | Private helps one user, no network; proxy helps many, over the network. | Tempting: a proxy helps only repeat requests by one user. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-42 | net-tls | An attacker copies a site's certificate. What can they do? | Nothing: the certificate is public. | Tempting: impersonate the site or decrypt past traffic. | Stanford CS 144, final, Fall 2021 | https://cs144.github.io/exams/21fa-final-ans.pdf |
| NET-43 | net-tls | An attacker steals a trusted CA's private key. What can they do? | Forge certificates and impersonate sites; not decrypt recorded traffic. | Official: they lack the site's private key. | Stanford CS 144, final, Fall 2021 | https://cs144.github.io/exams/21fa-final-ans.pdf |
| NET-44 | net-tls | Why can't IP, TCP or UDP checksums stop tampering, and what does? | An attacker can recompute a checksum; a keyed MAC or AEAD needs the secret. | Official: answers that cite public keys or certificates are wrong. | Stanford CS 144, final, Spring 2023 | https://cs144.github.io/exams/sp23_final-ans.pdf |
| NET-45 | net-tls | What does the server's certificate attest, and who must sign it? | That the public key belongs to the hostname, signed by a trusted CA. | Tempting: that the certificate itself encrypts the data. | Stanford CS 144, final, Spring 2023 | https://cs144.github.io/exams/sp23_final-ans.pdf |
| NET-46 | net-tls | During HTTPS, what can a router on the path still see: IPs, TCP numbers, DNS answers, status code, body? | IPs, TCP header, plain DNS; not status code or body. | Official: status codes are inside the encryption. | Berkeley CS 168, final, Spring 2026 | https://assets.cs168.io/exam/cs168-sp26-final-sols.pdf |
| NET-47 | net-tls | Is a public download safe if the site also publishes a hash of the file? | Only against network corruption; whoever can edit the server can change both. | Tempting: a hash authenticates the publisher. | MIT 6.1800, Exam 2, Spring 2025 | https://web.mit.edu/6.1800/www/assignments/old_exams/s25_2.pdf |
| NET-48 | net-tls | Messages are encrypted and MACed, but the sequence number travels outside both. Which attack remains? | Replay with a rewritten number; put the number under the encryption or MAC. | Official: just saying "replay attack" is not precise enough. | MIT 6.1800, Exam 2, Spring 2024 | https://web.mit.edu/6.1800/www/assignments/old_exams/s24_2.pdf |
| NET-49 | net-ip | Host is 10.1.1.3/24. Which of several addresses could a second host on the subnet get? | One in 10.1.1.x, unused; not the network address. | Official: 10.1.1.0 is normally reserved; the class had not taught that. | Berkeley CS 168, final, Spring 2026 | https://assets.cs168.io/exam/cs168-sp26-final-sols.pdf |
| NET-50 | net-ip | A home router gives a host 192.168.1.2. What subnet would its DHCP offer describe? | 192.168.1.0/24. | Tempting: /32 or the router's public range. | Berkeley CS 168, final, Spring 2025 | https://assets.cs168.io/exam/cs168-sp25-final-sols.pdf |
| NET-51 | net-ip | A table has overlapping prefixes /8, /16, /20. Which one forwards a given address? | The longest matching prefix. | Tempting: the lowest cost or first listed. | Berkeley CS 168, midterm, Spring 2024 | https://assets.cs168.io/exam/cs168-sp24-midterm-sols.pdf |
| NET-52 | net-ip | How many addresses are in a /20, and how many /20s fit in a /16? | 4096; 16. | Tempting: subtracting prefix lengths without raising 2 to the power. | Berkeley CS 168, midterm, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-midterm-sols.pdf |
| NET-53 | net-nat | Two inside hosts pick the same source port to the same server. What does the NAT router do? | Rewrites one port and remembers the mapping. | Tempting: drops one, or changes the destination port. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-54 | net-nat | Does a UDP DNS query need address translation? | Yes; the private source address must still be replaced. | Official: NAT does not always change the port, and UDP still needs rewriting. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-55 | net-nat | Behind NAT, what must the host itself do differently to reach a remote server? | Nothing; NAT is transparent to it. | Tempting: putting the router's public IP in its own packets. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-56 | net-nat | True or false: NAT cannot handle UDP because UDP is connectionless. | False; it tracks the address and port 5-tuple like TCP. | Official: official answer says exactly this. | Stanford CS 144, final, Spring 2023 | https://cs144.github.io/exams/sp23_final-ans.pdf |
| NET-57 | net-nat | Can a host behind one NAT open a TCP connection straight to a host behind another? | Not without port forwarding, hole punching or a relay. | Tempting: yes, using the private IP. | Berkeley CS 168, final, Summer 2025 | https://assets.cs168.io/exam/cs168-su25-final-sols.pdf |
| NET-58 | net-dhcp | What source and destination IP does a DHCP discover use? | 0.0.0.0 to 255.255.255.255. | Official: broadcast because the host knows nothing yet. | Berkeley CS 168, final, Summer 2025 | https://assets.cs168.io/exam/cs168-su25-final-sols.pdf |
| NET-59 | net-dhcp | What does the DHCP offer contain? | The host's address, subnet, default router and DNS server. | Tempting: including MAC addresses of other hosts. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-60 | net-dhcp | Will a host that rejoins a network get the same IP? | Sometimes; addresses are leased. | Tempting: always. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-61 | net-switch | To send to a host on another subnet, whose MAC address goes in the frame? | The default router's, learned by ARP. | Tempting: the destination host's MAC, or asking DNS for a MAC. | Berkeley CS 168, final, Spring 2025 | https://assets.cs168.io/exam/cs168-sp25-final-sols.pdf |
| NET-62 | net-switch | After talking to a remote server and DNS, what is in the host's ARP cache? | Only on-link neighbours; remote IPs resolve through the router's MAC. | Tempting: an entry pairing a remote IP with the remote host's MAC. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-63 | net-switch | Are ARP requests and replies broadcast? | Requests are broadcast, replies typically unicast. | Tempting: both broadcast. | Berkeley CS 168, final, Spring 2024 | https://assets.cs168.io/exam/cs168-sp24-final-sols.pdf |
| NET-64 | net-switch | What does a learning switch do with a frame whose destination it has not seen, and when does it learn? | Floods it; learns the sender's port from the source address. | Tempting: learning from the destination address. | Berkeley CS 168, midterm, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-midterm-sols.pdf |
| NET-65 | net-switch | Why does a switched network run Spanning Tree Protocol? | To disable redundant links so frames cannot loop. | Tempting: it finds shortest paths between every pair. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-66 | net-routing | A link fails and only the two adjacent routers have recomputed. What can happen to packets? | Temporary loops or detours until all routers agree. | Tempting: routing is correct immediately. | Berkeley CS 168, midterm, Spring 2024 | https://assets.cs168.io/exam/cs168-sp24-midterm-sols.pdf |
| NET-67 | net-routing | What is the count-to-infinity problem, and does BGP have it? | Distance-vector routers keep raising costs for a dead route; BGP avoids it with AS paths. | Tempting: saying BGP suffers from it. | Berkeley CS 168, midterm, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-midterm-sols.pdf |
| NET-68 | net-routing | Which IP header fields must a router change when forwarding IPv4? | TTL and header checksum. | Tempting: source or destination IP. | Berkeley CS 168, midterm, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-midterm-sols.pdf |
| NET-69 | net-routing | A provider and a customer both offer a route. Does BGP simply take the shortest path? | No; business policy comes first: customer, then peer, then provider. | Official: preferring the provider route loses money. | Berkeley CS 168, midterm, Spring 2025 | https://assets.cs168.io/exam/cs168-sp25-midterm-sols.pdf |
| NET-70 | net-mtu | A router with a small MTU must forward an 8000-byte IPv4 payload. What differs among fragments? | More-fragments flag and offset; same ID and addresses. | Tempting: saying the headers are identical. | Berkeley CS 168, midterm, Spring 2026 | https://assets.cs168.io/exam/cs168-sp26-midterm-sols.pdf |
| NET-71 | net-mtu | What does IPv6 do with a packet too large for the next link? | Drops it; the sender resends smaller. Routers never fragment. | Official: data is not lost for good. | Berkeley CS 168, midterm, Spring 2026 | https://assets.cs168.io/exam/cs168-sp26-midterm-sols.pdf |
| NET-72 | net-mtu | One link silently drops packets over 1000 bytes. Why does ordinary traceroute not find it? | Its probes are small; repeat with large probes and compare. | Official: the probes are unaffected by the fault. | Berkeley CS 168, midterm, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-midterm-sols.pdf |
| NET-73 | net-lb | Why can anycast be a poor fit for large CDN downloads? | A route change can move a live TCP connection to a server that lacks it. | Official: short DNS exchanges do not suffer this. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-74 | net-lb | Why do all packets of one TCP flow take the same path under ECMP? | The router hashes the 5-tuple. | Official: two flows between the same hosts may take different paths. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-75 | net-lb | If the origin is always faster than the CDN, why still use a CDN? | Redundancy, less origin load, less backbone bandwidth. | Tempting: no reason. | Berkeley CS 168, final, Fall 2024 | https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf |
| NET-76 | net-lb | Which can a CDN help with: private per-user responses, fast global delivery, origin load, bandwidth? | All but private per-user responses. | Official: private responses belong only in browser caches. | Berkeley CS 168, final, Summer 2025 | https://assets.cs168.io/exam/cs168-su25-final-sols.pdf |
| NET-77 | net-tools | What does traceroute rely on to find each hop? | TTL expiry and ICMP replies; the UDP probe carries no ICMP. | Official: probe is UDP over IP; ICMP is only the reply. | Berkeley CS 168, midterm, Spring 2026 | https://assets.cs168.io/exam/cs168-sp26-midterm-sols.pdf |
| DS-01 | ds-consensus | Can a 3-node cluster with a majority-based log keep working with one node down or a partition? | Yes, the side holding a majority continues. | Tempting: needing all three. | MIT 6.5840/6.824, Exam 1, Spring 2024 | https://pdos.csail.mit.edu/6.824/quizzes/q24-1-sol.pdf |
| DS-02 | ds-consensus | A leader has entries no other server has. Can another server still become leader? | Yes; only committed entries must be present. | Official: the extra entry is not committed. | MIT 6.1800, Exam 2, Spring 2024 | https://web.mit.edu/6.1800/www/assignments/old_exams/s24_2.pdf |
| DS-03 | ds-consensus | Which bugs break safety and which only liveness: slow or too-eager elections, deadlock, divergent applies, accepting stale terms? | Elections and deadlock stall; divergence and stale terms corrupt. | Official: a too-quick election does not violate safety. | MIT 6.5840/6.824, Exam 1, Spring 2025 | https://pdos.csail.mit.edu/6.824/quizzes/q25-1-sol.pdf |
| DS-04 | ds-consensus | A node forgets whom it voted for after a crash or bad update. What can happen? | Two leaders in one term (split brain). | Official: official solution traces the double vote. | MIT 6.5840/6.824, Exam 1, Spring 2024 | https://pdos.csail.mit.edu/6.824/quizzes/q24-1-sol.pdf |
| DS-05 | ds-consensus | A leader can send but not receive. Why is no new leader elected? | Its heartbeats keep arriving and reset the followers' timers. | Tempting: assuming followers elect because the leader is unreachable. | MIT 6.5840/6.824, Exam 1, Spring 2025 | https://pdos.csail.mit.edu/6.824/quizzes/q25-1-sol.pdf |
| DS-06 | ds-consensus | Failover order is fixed by server ID with perfect failure detection. Can there be two primaries? | Not without partitions; with any partition, yes. | Official: symmetric partitions already break it, not only one-way ones. | MIT 6.1800, Exam 2, Spring 2025 | https://web.mit.edu/6.1800/www/assignments/old_exams/s25_2.pdf |
| DS-07 | ds-consistency | Two clients each read x=10, then write x+1 and x*2, overlapping. What can x be? | 11 or 20; 22 only if one read saw the other's write. | Tempting: assuming linearizable reads and writes make the update atomic. | MIT 6.5840/6.824, Exam 1, Spring 2025 | https://pdos.csail.mit.edu/6.824/quizzes/q25-1-sol.pdf |
| DS-08 | ds-consistency | A read starts after another read returned a new value. May it return the old one in a linearizable store? | No. Once seen, later reads must see it. | Official: order of non-overlapping operations is fixed. | MIT 6.5840/6.824, Exam 1, Spring 2024 | https://pdos.csail.mit.edu/6.824/quizzes/q24-1-sol.pdf |
| DS-09 | ds-consistency | A new leader serves reads straight from its table without going through the log. Safe? | No; it may not have applied an acknowledged write. | Official: official answer gives this stale read. | MIT 6.5840/6.824, Exam 2, Spring 2024 | https://pdos.csail.mit.edu/6.824/quizzes/q24-2-sol.pdf |
| DS-10 | ds-consistency | Reads go to any replica while the primary forwards writes. What can one reader see? | Old, new, then old again. | Official: once all replicas have a later write, the oldest value cannot return. | MIT 6.5840/6.824, Exam 1, Spring 2023 | https://pdos.csail.mit.edu/6.824/quizzes/q23-1-sol.pdf |
| DS-11 | ds-cache | Code writes the database then the cache; two writers race. What goes wrong? | Cache and database disagree until the next write. | Official: the orders can differ and staleness persists. | MIT 6.5840/6.824, Exam 2, Spring 2024 | https://pdos.csail.mit.edu/6.824/quizzes/q24-2-sol.pdf |
| DS-12 | ds-retry | A client retries a failed append. Is it applied exactly once? | No; it can be applied twice. | Official: the primary does not dedupe for you. | MIT 6.5840/6.824, Exam 1, Spring 2025 | https://pdos.csail.mit.edu/6.824/quizzes/q25-1-sol.pdf |
| DS-13 | ds-retry | A conditional write succeeds but the reply is lost. What does the retrying client see? | A version mismatch: outcome unknown, not proven failure. | Official: the lock can be set while every caller believes it failed. | MIT 6.5840/6.824, Exam 1, Spring 2025 | https://pdos.csail.mit.edu/6.824/quizzes/q25-1-sol.pdf |
| DS-14 | ds-retry | Where must duplicate request IDs be checked: when the request arrives, or when it is applied? | At apply time, in order. | Official: an arrival-time check lets a resend apply twice. | MIT 6.5840/6.824, Exam 2, Spring 2024 | https://pdos.csail.mit.edu/6.824/quizzes/q24-2-sol.pdf |
| DS-15 | ds-retry | MapReduce tasks increment an external database and counts come out too high. Why? | Failed or slow tasks are re-run and add again. | Tempting: blaming a counting bug in the map function. | MIT 6.5840/6.824, Exam 1, Spring 2022 | https://pdos.csail.mit.edu/6.824/quizzes/q22-1-sol.pdf |
| DS-16 | ds-time | A lock service gives a lease and the grant is delayed in the network. What can break? | Holder's lease outlives the granter's view, so two holders act. | Official: a fast holder clock only costs availability; delay costs correctness. | MIT 6.5840/6.824, Exam 1, Spring 2022 | https://pdos.csail.mit.edu/6.824/quizzes/q22-1-sol.pdf |
| DS-17 | ds-time | How does a system guarantee at most one primary with leases? | Grant a new one only after the old one expires. | Tempting: rely on the old primary noticing it was replaced. | MIT 6.5840/6.824, Exam 1, Spring 2023 | https://pdos.csail.mit.edu/6.824/quizzes/q23-1-sol.pdf |
| DS-18 | ds-time | A lock holder's laptop sleeps without unlocking. How does a waiter ever get the lock, and can the sleeper later delete it? | Session expires and the ephemeral node is removed; the dead session's delete is ignored. | Official: official answer covers both. | MIT 6.5840/6.824, Exam 1, Spring 2022 | https://pdos.csail.mit.edu/6.824/quizzes/q22-1-sol.pdf |
| DS-19 | ds-shard | A partition function sends every key to the same reducer. Effect? | Same total work, one worker: wall time rises by the number of workers. | Official: CPU time does not grow. | MIT 6.5840/6.824, Exam 1, Spring 2025 | https://pdos.csail.mit.edu/6.824/quizzes/q25-1-sol.pdf |
| DS-20 | ds-shard | A key-value store splits one partition into two, same traffic, and now throttles. Why? | Capacity is split evenly; a hot partition gets more than its share. | Tempting: blaming total load. | MIT 6.5840/6.824, Exam 2, Spring 2023 | https://pdos.csail.mit.edu/6.824/quizzes/q23-2-sol.pdf |
| DS-21 | ds-shard | Sharding or replication for a few very popular keys? Which holds more distinct data? | Replication for hot keys; sharding holds more. | Tempting: sharding solves hot keys. | MIT 6.5840/6.824, Exam 2, Spring 2023 | https://pdos.csail.mit.edu/6.824/quizzes/q23-2-sol.pdf |
| DB-01 | db-tx | In two-phase commit, a participant voted yes and the coordinator crashed. May it commit or abort alone? | No; it must wait, since it cannot know the outcome. | Official: 'both prepared' is not a decision. | MIT 6.1800, Exam 2, Spring 2025 | https://web.mit.edu/6.1800/www/assignments/old_exams/s25_2.pdf |
| DB-02 | db-tx | A participant restarts while prepared and throws the transaction away. Why is that wrong? | The coordinator may already have committed elsewhere. | Official: breaks atomicity and serializability. | MIT 6.5840/6.824, Exam 1, Spring 2024 | https://pdos.csail.mit.edu/6.824/quizzes/q24-1-sol.pdf |

## How often

28 exams were read or searched: Berkeley CS 168 (10: midterm and final of Spring 2024, Fall 2024, Spring 2025, Summer 2025, Spring 2026), Stanford CS 144 (4: Fall 2021 and Spring 2023), MIT 6.1800 (6: Spring 2023, 2024, 2025, both exams) and MIT 6.5840/6.824 (8: Spring 2022 to 2025, both exams). The Spring 2024 CS 168 final is an official partial practice version.

These counts are **approximate (about plus or minus 2)**. They come from keyword searches over the extracted text, trimmed by hand where I had read the question. A passing mention in a long exam can still slip in, and the image-only 6.1800 exams were searched through OCR.

| tag | exams that ask it (of 28) | courses (of 4) |
|---|---|---|
| net-routing | 17 | 3 |
| net-tcp | 13 | 3 |
| net-dns | 12 | 3 |
| net-switch (ARP, learning switches, spanning tree) | 12 | 3 |
| ds-consensus | 10 | 2 |
| ds-consistency | 10 | 2 |
| net-ip | 9 | 1 |
| net-layers | 9 | 2 |
| ds-retry | 8 | 3 |
| net-tls (incl. secure channels, DNSSEC) | 7 | 3 |
| net-dhcp | 7 | 2 |
| net-lb (CDN, anycast, ECMP, proxy) | 7 | 2 |
| net-tools | 7 | 2 |
| net-url (join a network and load a page) | 6 | 2 |
| net-http | 6 | 2 |
| net-nat | 6 | 2 |
| net-udp | 6 | 2 |
| ds-time (clocks, leases) | 6 | 1 |
| ds-cache | 5 | 3 |
| net-mtu | 4 | 1 |
| ds-shard | 4 | 1 |

What this says for interview study (my inference):

- The most repeated item that is also a classic interview question is the chain DHCP, ARP, DNS, TCP, TLS, HTTP. It appears as a full multi-part question in the CS 168 finals of Fall 2024, Spring 2025, Summer 2025 and Spring 2026 and in the CS 144 finals of 2021 and 2023.
- Routing tops the count mainly because CS 168 sets long distance-vector, BGP and spanning tree traces. Interviews are unlikely to go that deep.
- Sharding, clocks and MTU show low counts partly because only one of these courses examines them. A low count is not evidence that employers skip them.

## CompTIA Network+ N10-009

Source: [CompTIA Network+ N10-009 V9 Exam Objectives, document version 6.0, copyright 2023](https://lecbyo.files.cmp.optimizely.com/download/35a7403ab73211ef9dcda6f347fbf652). **Caveat on provenance:** the PDF carries CompTIA's title and copyright, but it sits on an Optimizely content-hosting address, not on comptia.org. A web search surfaced it, and I did not find the link inside the HTML of [CompTIA's Network+ page](https://www.comptia.org/en-us/certifications/network/). Check against a copy downloaded from that page before citing it as official. A search result also showed that CompTIA lists a draft of a later version (V10).

Weights in that document: domain 1 Networking Concepts 23%, domain 5 Network Troubleshooting 24%.

Domain 1, closest to interviews (my summary):
- 1.1 The seven OSI layers.
- 1.2 What routers, switches, firewalls, IDS/IPS, load balancers, proxies, NAS/SAN, wireless gear, CDN, VPN, QoS and TTL do.
- 1.3 Cloud networking: VPC, security groups and lists, internet and NAT gateways, VPN and Direct Connect, deployment and service models, elasticity.
- 1.4 Common ports and protocols (including DNS, DHCP, SSH, HTTP/S, NTP, RDP, SMTP, LDAP), ICMP, TCP, UDP, GRE, IPsec, and unicast, multicast, anycast, broadcast.
- 1.6 Topologies: star, mesh, spine and leaf, three-tier, collapsed core; north-south and east-west traffic.
- 1.7 IPv4 addressing: public and private (RFC 1918), APIPA, loopback, classes, subnetting, VLSM, CIDR.
- 1.8 Newer topics: SDN and SD-WAN, VXLAN, zero trust, SASE, infrastructure as code, IPv6 transition (tunnelling, dual stack, NAT64).

Domain 5:
- 5.1 A troubleshooting method: identify the problem (gather information, ask what changed, reproduce it), form a theory, test it (escalate or revise if wrong), plan the fix, apply it, verify, prevent, and document.
- 5.2 Cabling and interfaces: wrong cable type, signal loss, crosstalk, bad termination, swapped send and receive, rising interface error counters (CRC, runts, giants, drops), port states, power over Ethernet, transceiver mismatch.
- 5.3 Network services: STP loops, root bridge and port states, wrong VLAN, ACLs, routing table and default route, address pool exhaustion, wrong gateway, wrong IP or mask, duplicate IP.
- 5.4 Performance: congestion, bottlenecks, bandwidth and throughput, latency, packet loss, jitter, and wireless interference, coverage, disconnects and roaming.
- 5.5 Tools: protocol analyzer, ping, traceroute, nslookup, dig, tcpdump, netstat, ip/ipconfig, arp, Nmap, LLDP/CDP, speed test; cable tester, toner, taps, Wi-Fi analyzer; switch and router "show" commands.

Gap against the courses (my inference): the exams read here rarely ask about symptoms and fixes (5.1 to 5.4). Domain 5 is the better source for troubleshooting practice, and the course exams for how things work.

## Best explanations

Places where the course text or solution explains the trap clearly.

1. **The whole join-and-load chain.** DHCP, then ARP for the router, DNS, then the site. [CS 168 textbook, end to end](https://textbook.cs168.io/end-to-end/end-to-end.html)
2. **Page load packet by packet, with why each step is needed.** [CS 144 final 2021, question 1](https://cs144.github.io/exams/21fa-final-ans.pdf)
3. **What NAT rewrites, port collisions, inbound connections.** [CS 168 textbook, NAT](https://textbook.cs168.io/end-to-end/nat.html)
4. **Flow control against your own and the other side's window.** [CS 168 final Fall 2024, Q1.3 and Q1.4](https://assets.cs168.io/exam/cs168-fa24-final-sols.pdf)
5. **What TLS hides and what stays visible to a router.** [CS 168 final Spring 2026, Q4.10](https://assets.cs168.io/exam/cs168-sp26-final-sols.pdf)
6. **What each stolen secret lets an attacker do (certificate, server key, CA key).** [CS 144 final 2021, question 5](https://cs144.github.io/exams/21fa-final-ans.pdf). See the warning below about the server-key part.
7. **Idempotency, including the two objections students raised (caching, changing answers).** [CS 144 midterm 2021, question 1](https://cs144.github.io/exams/21fa-midterm-ans.pdf)
8. **Lost replies, retries and conditional writes.** [6.5840 Exam 1 2025, question 2](https://pdos.csail.mit.edu/6.824/quizzes/q25-1-sol.pdf)
9. **Safety bugs against liveness bugs in Raft.** [6.5840 Exam 1 2025, question 7](https://pdos.csail.mit.edu/6.824/quizzes/q25-1-sol.pdf)
10. **DNS zones, delegation, caching and record types.** [CS 168 textbook, DNS](https://textbook.cs168.io/applications/dns.html)

Warnings before reusing course answers (from my own background knowledge, not checked against a source in this session):
- CS 144's 2021 final says a stolen server private key lets the attacker read past and current sessions. With the ephemeral key exchange that TLS 1.3 uses (forward secrecy), recorded past sessions cannot be decrypted that way. Do not teach the exam's answer as written.
- The CS 168 textbook's TLS page describes the client encrypting a secret with the server's RSA public key. TLS 1.3 no longer does this.
- "HTTP has no requirements on how error codes are used" (CS 168 Fall 2024) is looser than the HTTP standard, which defines what each code means.

## Gaps

- **Network+ objectives:** not fetched from a comptia.org address (see the caveat above).
- **CMU 15-440 / 15-441:** not used. The public exams I found were 2010 to 2012, outside the 2020 to 2026 window ([15-440 Fall 2012 exam page](https://www.cs.cmu.edu/~dga/15-440/F12/exams.html)). One guessed 15-441 address returned 403 and I left it.
- **Princeton COS 461:** no 2020 to 2026 exams found.
- **Kurose and Ross:** the public [interactive exercises](https://gaia.cs.umass.edu/kurose_ross/interactive/) and [knowledge checks](https://gaia.cs.umass.edu/kurose_ross/knowledgechecks/) exist but were not read. They are not exams, so they would not change the counts.
- **Not every page was read.** Parts of CS 168 Summer 2025 and Spring 2026, the CS 168 Spring 2025 midterm, several 6.5840 second exams and parts of 6.1800 were searched, not read line by line.
- **Thin in these courses:** refused connections against timeouts, TCP states such as TIME_WAIT, HTTP methods and status code families, load balancer health checks and layer 4 against layer 7, consistent hashing, logical clocks, firewalls and VPNs. I saw no question on them in what I read, so the table has no rows for refused-versus-timeout, TIME_WAIT, health checks, consistent hashing or logical clocks. These need another source.
- **No student error statistics** were in any file read.
