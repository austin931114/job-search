# Key terms for the networking and Linux interview guides, 2026-12-23

Scope: every More important topic of the networking guide (`site/data/interview/network-topics-1.js` to `network-topics-3.js`) and of the Linux guide (`linux-topics-1.js` and `linux-topics-2.js`). None of them had a Key terms box. Each one now has a `terms:` line right after its title, with 3 to 6 term card ids, picked so that the spoken answer and the explanation of the topic can be given with them. No other field of any topic changed, and no other guide was touched.

| What | Count |
|---|---|
| Networking topics given Key terms | 54 of 54 More important topics (network-topics-1.js 25, network-topics-2.js 10, network-topics-3.js 19) |
| Linux topics given Key terms | 26 of 26 More important topics (linux-topics-1.js 13, linux-topics-2.js 13) |
| New term cards | 10: 7 in `site/data/t/netdeep.js`, 3 in `site/data/t/linux.js` |
| Existing term cards changed | 0 |

Most topics needed only existing cards. Before adding a card, I checked whether an existing card already explains the idea. These were already covered, so they got no card of their own: the TCP/IP model (in the OSI model card), the endpoint policy (VPC endpoint card), the local route (route table card), the D state (ps and load average cards), the page cache (free and available memory cards), partitions (growpart card), "exec format error" (fork and exec card), `0.0.0.0` (loopback address card), and the Amazon DNS address and `127.0.0.53` (resolv.conf card).

## New term cards

In `site/data/t/netdeep.js` (topic netdeep, role support, More important):

- `round-trip-time`, Round trip time. Used by the networking topics "When they stop you and go deeper" and "curl -v".
- `time-to-first-byte`, Time to first byte. Same two topics.
- `public-ip`, Public IP address. Used by the networking topics "IP addresses, private and public", "Subnets, public and private" and "Internet gateway", and by the Linux topic "IP addresses, interfaces and routes".
- `virtual-private-gateway`, Virtual private gateway. Used by "Site-to-Site VPN".
- `customer-gateway`, Customer gateway. Used by "Site-to-Site VPN".
- `endpoint-private-dns`, Private DNS (interface endpoint). Used by "Interface endpoints and PrivateLink" and "API Gateway and its network". It underlines only in networking texts, because "private DNS" means other things elsewhere, such as a private DNS zone in general.
- `vpc-resolver`, Route 53 VPC Resolver. Used by the networking topic "DNS inside a VPC" and the Linux topic "DNS: names and /etc/resolv.conf".

In `site/data/t/linux.js` (topic linux, roles support and devops):

- `systemd-resolved`, systemd-resolved. Used by "DNS: names and /etc/resolv.conf".
- `linux-group`, Group (Linux). Used by "Users, groups and sudo".
- `shell`, Shell. Used by "What happens when you type a command" and "Scheduled jobs: cron and systemd timers". It underlines only in Linux texts, because "shell" is a common word.

## Sources behind the new cards

Each fact in the new cards was checked against one of these pages in this run:

- Public IP address: [EC2 instance IP addressing](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-instance-addressing.html) (the public IPv4 address is released at stop and a new one is given at start) and [VPC internet gateways](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_Internet_Gateway.html) (the instance knows only its private address; the gateway does one-to-one NAT).
- Round trip time and time to first byte: the [curl manual](https://curl.se/docs/manpage.html) (`time_connect`, `time_appconnect`, `time_starttransfer`) and [RFC 8446](https://www.rfc-editor.org/rfc/rfc8446) (the 1-RTT handshake of TLS 1.3).
- Route 53 VPC Resolver: [Amazon DNS server](https://docs.aws.amazon.com/vpc/latest/userguide/AmazonDNS-concepts.html) (addresses, DNS support and DNS hostnames and their defaults) and [What is Route 53 VPC Resolver](https://docs.aws.amazon.com/Route53/latest/DeveloperGuide/resolver.html) (what it answers, and its old name).
- Virtual private gateway and customer gateway: [How Site-to-Site VPN works](https://docs.aws.amazon.com/vpn/latest/s2svpn/how_it_works.html), [Customer gateway options](https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-options.html) and [Site-to-Site VPN quotas](https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-limits.html).
- Private DNS of an interface endpoint: [Access AWS services through PrivateLink](https://docs.aws.amazon.com/vpc/latest/privatelink/privatelink-access-aws-services.html) and [Private REST APIs in API Gateway](https://docs.aws.amazon.com/apigateway/latest/developerguide/apigateway-private-apis.html) (with private DNS on, the default endpoint of public APIs can't be reached).
- systemd-resolved: [systemd-resolved(8)](https://man7.org/linux/man-pages/man8/systemd-resolved.service.8.html), [resolvectl(1)](https://man7.org/linux/man-pages/man1/resolvectl.1.html) and the Ubuntu Server page [Configuring networks](https://ubuntu.com/server/docs/explanation/networking/configuring-networks/).
- Group (Linux): [usermod(8)](https://man7.org/linux/man-pages/man8/usermod.8.html), [credentials(7)](https://man7.org/linux/man-pages/man7/credentials.7.html) and [newgrp(1)](https://man7.org/linux/man-pages/man1/newgrp.1.html).
- Shell: [bash(1)](https://man7.org/linux/man-pages/man1/bash.1.html) (how a command name is found, and exit statuses 126 and 127).

## Checks

- `node tools/subject-picks.js`: wrote `site/data/picks.js`, 153 subjects. Each new card belongs to at least one subject (for example Networking in short, DNS, Linux in short).
- `node check-data.js`: 15 problems, all in the IT support files that another session is building (`data/q/itsupport.js` and `data/t/itsupport.js` are not in `data/files.js`; the guides it-accounts, it-pc, it-m365 and it-tickets use a topic itsupport that is not in `data/topics.js`; it-hire and those four guides belong to no subject). Before these edits there were 8 problems of the same kind. None is in a file of this task.
- check-data.js skips its study map checks while any problem exists, so I also ran those from a scratch copy that ignores the other problems. They found nothing in this work: picks.js is current, every term card belongs to a subject, and every subject page is complete with its own files.
- `node tests/serve-test.js`: 42 passed, 0 failed.
- Both guides drawn with `layout()` from `site/interview.js`: 54 and 26 Key terms boxes, each with 3 or more terms, and all 10 new cards appear.

## Left open

- The Linux topic "DNS: names and /etc/resolv.conf" says that systemd-resolved manages `/etc/resolv.conf` on Amazon Linux 2023 and on Ubuntu. Ubuntu's own docs confirm it for Ubuntu. I could not confirm it for Amazon Linux 2023 from an AWS page in this run, so the new card names only Ubuntu. The topic text stays as it was, because this task changed only `terms`.
- The phrase "Route 53 VPC Resolver endpoints" is the title of one networking topic. Where that title is underlined, it now leads to the VPC Resolver card, because the longer match wins. That card links to the Resolver endpoint card.
