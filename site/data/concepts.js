// The cheat sheet (read.html): which concepts belong to which topic, and which checked sentences each of them shows. Chosen by hand.
// This file holds choices. A fact is corrected where it stands (data/t/, data/interview/), and the sheet shows the new text. The one
// exception are the short cells of the tables (rows): they are written here, and each names its source. site/concepts.js puts the pieces
// together and explains them. tests/concepts-test.js fails when a pointer names nothing, when such a cell holds a number, a command or a
// word that its source does not have, or when a name is an interview question.
//
// areas   The areas (ids in data/subjects.js) that a round is about. A sheet divides its words over them, by the reports on their topics.
//         A technical round and a test show technical areas only, a recruiter call and a final round the others.
// topics  The concepts of a topic (its id in data/subjects.js), the most basic one first: the first ones become Must know. A concept
//         may stand in several topics. Then it counts more, and it is shown once, in the topic that names it earliest.
// cards   What a concept shows. Without a card, a concept is a word of data/t/ with that id: its short, more, ex and vs.
//           what, how, ex, vs   other sentences for that part. "1-2" or "2": these sentences of the word's own field. "test:1": of another
//                               field. "tcp.vs:1", "network#dns.deep:2/1": of another word or text. "-": nothing fits, so this part stays
//                               out below Full. The test lists these gaps. "+" in front, as in "+short": this sentence comes one version later than its part.
//           not                 the thing it is taken for: "Not the same as UDP". Without it, the label is "Don't confuse".
//           name, full          when the word's own name does not fit
//           texts               the checked texts that Full adds, with their charts, tables, steps, faults and commands
//           also                smaller words that Full adds at the end
// titles  Other headings for texts whose title is a question or something that a customer says.
// short   For each area, words whose short form its sentences use and none of its concepts explains. The first time one stands on a sheet,
//         its long form follows in brackets: "an EC2 (Amazon Elastic Compute Cloud) instance".
// drop    Sentences that never show here, because they are advice for an interview and not knowledge.
// rows    The lines of the tables, by table (facts, commands, pairs), and those of the facts by group: ports, codes, addresses, limits. A
//         line is [version, concept, left, right, where it stands], or [version, concept, left, where it stands] to show that sentence, or
//         [version, concept, row of a table]. The version is the first one that may show the line.
window.CONCEPTS = {
  areas: {
    tech: 'net linux web aws ship db data ai code design dc trouble customer pm buying biz industry',
    test: 'net linux web aws ship db data ai code design dc trouble customer pm buying biz industry screens',
    recruiter: 'talk hire biz industry market',
    'final': 'talk hire customer biz industry market'
  },
  topics: {
    // Networking
    open: 'request-path https name-resolution-error vpc-path time-to-first-byte round-trip-time',
    ip: 'ip-address cidr subnet osi-model dhcp private-ip-range public-ip default-gateway switch arp mtu',
    tcp: 'tcp udp port handshake connection-refused connection-timed-out firewall ephemeral-port tcp-close tcp-reset time-limits tcp-speed',
    dns: 'dns dns-record ttl recursive-resolver authoritative-name-server a-record cname nxdomain servfail negative-caching',
    'dns-aws': 'route-53 hosted-zone alias-record vpc-resolver split-horizon-dns routing-policies r53-health resolver-endpoint custom-domain',
    tls: 'tls certificate certificate-authority certificate-chain subject-alternative-name sni',
    http: 'http http-status-code http-request http-headers proxy http-redirect web-server http2',
    lb: 'load-balancer target-group health-check alb network-load-balancer http-502 http-503 http-504',
    vpc: 'vpc nat subnet route-table internet-gateway nat-gateway security-group elastic-ip eni ipv6',
    firewalls: 'firewall security-group network-acl stateful-firewall vpc-flow-logs reachability-analyzer',
    endpoints: 'vpc-endpoint gateway-endpoint privatelink deploy-network',
    hybrid: 'ipsec-vpn client-vpn vpc-peering transit-gateway direct-connect bgp overlap ospf',
    cdn: 'cdn cloudfront cloudfront-origin cloudfront-behavior cache-control cloudfront-invalidation cf-errors cf-403 oac global-accelerator',
    'net-tools': 'curl dig nc ss ping traceroute mtr tcpdump openssl-s-client iperf3'
  },
  cards: {
    // open
    'request-path': { name: 'The path of a web request', what: 'network#open.what:1', how: 'network#open.points:1-4', ex: 'curl.test:1', vs: '-', texts: 'network#open' },
    https: { not: 'HTTP', vs: '1-2' },
    'name-resolution-error': { ex: '1', vs: '1 +2', not: 'a timeout' },
    'vpc-path': { name: 'The way into a VPC', what: 'network#path.what:1', how: 'network#path.points:1 network#path.points:5', ex: 'network#path.points:2-4', vs: '-', texts: 'network#path' },
    'time-to-first-byte': { not: 'the total time', vs: '1 +2' },
    'round-trip-time': { how: '1', not: 'bandwidth' },

    // ip
    'ip-address': { how: '1', ex: '1', vs: '1', not: 'a MAC address', texts: 'network#ip' },
    cidr: { how: '1-2', ex: '1', vs: '2', not: 'a subnet', texts: 'network#cidr', also: 'subnet-mask' },
    'osi-model': { ex: 'network#layers.points:5', vs: 'network#layers.what:2', not: 'the TCP/IP model', texts: 'network#layers' },
    dhcp: { how: '1', ex: '1', vs: '1', not: 'DNS', texts: 'network#dhcp', also: 'link-local-address dhcp-option-set' },
    'private-ip-range': { how: '1-2', vs: '1', not: 'a link-local address' },
    'public-ip': { how: '1', ex: '1-2', not: 'an Elastic IP address' },
    'default-gateway': { how: '1', vs: 'internet-gateway.vs:2 +1', not: 'an internet gateway' },
    'switch': { name: 'Switch', what: 'network#switch.what:1', how: 'network#switch.next:2/2-3 +network#switch.next:2/4 network#switch.points:5', ex: 'network#switch.breaks:1-2', vs: 'network#switch.what:2', not: 'a router', texts: 'network#switch' },
    arp: { how: 'network#arp.what:2 1-2', not: 'DNS', texts: 'network#arp' },
    mtu: { ex: 'network#mtu.breaks:1', not: 'MSS', texts: 'network#mtu', also: 'path-mtu-discovery' },

    // tcp
    tcp: { what: '+short network#tcpudp.what:1 network#handshake.points:1', how: 'network#tcpudp.deep:2/3', ex: 'test:1-2', vs: '1', not: 'UDP', texts: 'network#tcpudp network#handshake network#close' },
    udp: { how: '1', ex: '1 +2', vs: '1', not: 'TCP', texts: 'network#tcpudp' },
    port: { how: '1', ex: '+1 2', vs: 'ephemeral-port.short', not: 'an ephemeral port', texts: 'network#ports' },
    handshake: { how: '1', ex: '1', vs: '1', not: 'the TLS handshake', texts: 'network#handshake' },
    'connection-refused': { how: '1', ex: '1', vs: '1', not: 'a timeout' },
    'connection-timed-out': { how: '2', vs: '1 +2', not: 'a refused connection' },
    'ephemeral-port': { how: 'test:1-3', vs: '1 +2', not: 'a listening port', texts: 'network#ports' },
    'tcp-close': { name: 'Closing a connection', what: 'network#close.what:1', how: 'network#close.deep:1/1-2', ex: 'network#close.breaks:2', vs: 'network#close.what:2', not: 'a reset', texts: 'network#close', also: 'time-wait close-wait' },
    'tcp-reset': { name: 'TCP reset (RST)', how: '2', ex: '1', vs: '1', not: 'a normal close' },
    'time-limits': { name: 'Time limits of a connection', what: 'network#numbers.what:1-2', how: 'network#numbers.points:2-3', ex: 'tcp-keepalive.ex:1 tcp-keepalive.test:1', vs: '-', texts: 'network#numbers', also: 'alb-idle-timeout tcp-keepalive http-keep-alive' },
    'tcp-speed': { name: 'Flow control and congestion control', what: 'network#tcprate.short:1 network#tcprate.points:2-3', how: 'network#tcprate.points:4', ex: 'network#tcprate.breaks:1/1-2', vs: '-', texts: 'network#tcprate' },

    // dns
    dns: { how: 'network#dns.points:1 1-2', ex: '1', not: 'a connection', texts: 'network#dns', also: 'root-server tld dns-delegation name-server' },
    'dns-record': { ex: '1', vs: '1', not: 'a zone', texts: 'network#records', also: 'mx-record txt-record ptr-record ns-record soa-record zone-apex' },
    ttl: { how: '2', ex: '1', vs: '2', not: 'the TTL of an IP packet', texts: 'network#ttl' },
    'recursive-resolver': { how: 'test:1', ex: '2', not: 'an authoritative name server' },
    'authoritative-name-server': { how: '1', not: 'a recursive resolver' },
    'a-record': { how: '1', ex: '1', vs: '1', not: 'a CNAME' },
    cname: { ex: '1', not: 'an alias record' },
    nxdomain: { not: '`SERVFAIL`' },
    servfail: { not: '`NXDOMAIN`' },
    'negative-caching': { not: 'normal caching' },

    // dns-aws
    'route-53': { how: '1', vs: '2', not: 'the VPC Resolver' },
    'hosted-zone': { how: '2', vs: '1 +2', not: 'the registrar', texts: 'network#phz' },
    'alias-record': { how: '2', vs: '1 +2', not: 'a CNAME' },
    'vpc-resolver': { name: 'VPC Resolver', how: '1', vs: '1 +2', not: 'a Resolver endpoint', texts: 'network#vpcdns' },
    'split-horizon-dns': { not: 'a cached old answer', texts: 'network#phz' },
    'routing-policies': { name: 'Route 53 routing policies', what: 'network#r53pol.what:1-2', how: 'network#r53pol.points:2 network#r53pol.points:4', ex: 'network#r53pol.points:1 network#r53pol.breaks:3', vs: 'network#r53pol.points:3 network#r53pol.points:5', not: 'weights at the load balancer', texts: 'network#r53pol' },
    'r53-health': { name: 'Route 53 health checks', what: 'network#r53hc.what:1', how: 'network#r53hc.what:2 network#r53hc.points:2', ex: 'network#r53hc.breaks:2', vs: '-', texts: 'network#r53hc' },
    'resolver-endpoint': { how: '2-3', not: 'a VPC endpoint', texts: 'network#res' },
    'custom-domain': { name: 'Custom domain and its certificate', what: 'web#domains.what:1', how: 'web#domains.what:2 web#domains.short:4', ex: 'web#domains.breaks:3', vs: '-', texts: 'web#domains' },

    // tls
    tls: { how: '1 +network#tls.next:1', ex: 'test:1 +1 +network#openssl.points:3', vs: '2', not: 'TCP', texts: 'network#tls', also: 'cipher-suite session-key hsts' },
    certificate: { how: '2', ex: '1', not: 'the private key', texts: 'network#tls chg-tls' },
    'certificate-authority': { how: '1', vs: '1-2' },
    'certificate-chain': { how: '1-2', vs: '-' },
    'subject-alternative-name': { name: 'Subject alternative name (SAN)', how: '1', vs: '1-2', ex: '1-2', not: 'an expired or untrusted certificate' },
    sni: { not: 'the `Host` header' },

    // http
    http: { how: '1-2 +network#http.next:1', vs: '1', not: 'HTTPS', texts: 'network#http' },
    'http-status-code': { ex: '1-2', not: 'a connection error', texts: 'network#http web#web-200', also: 'http-401 http-403 http-404 http-429 http-500' },
    'http-request': { how: '1-2 +rest-api.more:1 +idempotent.more:1-2', ex: '1', not: 'the response', texts: 'network#req', also: 'idempotent' },
    'http-headers': { name: 'HTTP headers', what: 'web#web-headers.what:1', how: 'web#web-headers.what:2', ex: 'network#req.breaks:2', vs: '-', texts: 'web#web-headers', also: 'content-type' },
    proxy: { how: '1-2', ex: '1-2 +x-forwarded-for.more:2', vs: '1 +2', not: 'NAT', texts: 'network#proxy', also: 'x-forwarded-for' },
    'http-redirect': { how: '1-3', not: 'a rewrite' },
    'web-server': { name: 'Web server', what: 'web#web-servers.what:1-2', how: 'web#web-servers.what:4', ex: 'web#web-servers.points:4', vs: 'web#web-servers.what:3', not: 'an application server', texts: 'web#web-servers' },
    http2: { how: '1-2', vs: 'network#http.next:2/1', not: 'HTTP/1.1' },

    // lb
    'load-balancer': { how: 'network#elb.deep:1/2 +network#tg.breaks:4', ex: '1-2', texts: 'network#elb', also: 'cross-zone sticky-session gateway-load-balancer deregistration-delay' },
    'target-group': { how: '1', vs: 'alb-listener.vs:1-2', not: 'a listener', texts: 'network#tg' },
    'health-check': { how: '1', vs: '1 +2', not: 'an EC2 status check', texts: 'network#tg' },
    alb: { name: 'ALB', full: 'Application Load Balancer', how: '1 +network#elb.points:5', ex: '1-2 +alb-listener.ex:1-2', vs: '1 +2', not: 'an NLB', texts: 'network#elb', also: 'alb-listener alb-listener-certificate' },
    'network-load-balancer': { name: 'NLB', full: 'Network Load Balancer', how: '1', ex: '1', vs: '1 +2', not: 'an ALB', texts: 'network#elb' },
    'http-502': { what: '1 more:1', how: 'network#5xx.breaks:1', vs: '1 +2 3', not: '503 or 504', texts: 'network#5xx' },
    'http-503': { what: '1 more:1', how: '3', ex: '1-2', vs: '1-2 +3', not: '502 or 504', texts: 'network#5xx' },
    'http-504': { what: '1 more:1', how: '2', ex: '1 alb-idle-timeout.ex:2', vs: '1 +2 3', not: '502 or 503', texts: 'network#5xx' },

    // vpc
    vpc: { how: '1', ex: 'network#vpc.breaks:2', vs: 'test:1', not: 'a subnet', texts: 'network#vpc' },
    nat: { how: '1', ex: '1', not: 'an internet gateway', texts: 'network#nat' },
    subnet: { vs: '1', texts: 'network#subnet', also: 'public-subnet private-subnet' },
    'route-table': { how: '1', ex: '1-2 network#subnet.points:3', vs: '1 +2', not: 'a firewall', texts: 'network#route', also: 'longest-prefix-match blackhole-route' },
    'internet-gateway': { how: '1', vs: '1 +2', not: 'a NAT gateway', texts: 'network#igw' },
    'nat-gateway': { how: '2', vs: '1 +2', not: 'an internet gateway', texts: 'network#natgw' },
    'elastic-ip': { how: '1', vs: 'test:1', texts: 'network#eip' },
    eni: { name: 'Elastic network interface (ENI)', what: 'network#eni.what:1', ex: '1 web#lam-sometimes.breaks:11/3-4', not: 'an Elastic IP address', texts: 'network#eni' },
    ipv6: { how: '2', not: 'IPv4', texts: 'network#ipv6' },

    // firewalls
    firewall: { how: '2', vs: '1 +2', not: 'a security group', also: 'host-firewall' },
    'security-group': { how: '1-3', ex: '1', vs: '1 +2', not: 'a network ACL', texts: 'network#sgnacl' },
    'network-acl': { how: '1-2', vs: '1 +2', not: 'a security group', texts: 'network#sgnacl' },
    'stateful-firewall': { vs: '1 +2', not: 'allow and deny' },
    'vpc-flow-logs': { vs: '1 +2', not: 'CloudTrail', texts: 'network#flow' },
    'reachability-analyzer': { vs: '1 +2', not: 'VPC Flow Logs', texts: 'network#ra' },

    // endpoints
    'vpc-endpoint': { how: '1-2', vs: '1-2 +3', not: 'a NAT gateway' },
    'gateway-endpoint': { name: 'Gateway endpoint', what: 'network#ife.points:1 network#gwe.points:2', how: 'network#gwe.points:5', ex: 'network#gwe.points:3-4', vs: 'network#ife.points:2', not: 'an interface endpoint', texts: 'network#gwe' },
    privatelink: { name: 'Interface endpoint (PrivateLink)', what: 'network#ife.what:1', how: '1 network#ife.deep:4/3 network#ife.points:3', not: 'VPC peering', texts: 'network#ife', also: 'endpoint-private-dns' },
    'deploy-network': { name: 'The network a deployment needs', what: 'network#depnet.what:1', how: 'network#depnet.what:2', ex: 'network#depnet.breaks:1', vs: '-', texts: 'network#depnet' },

    // hybrid. The long form of VPN stands nowhere in the knowledge base. It is from the glossary of NIST: csrc.nist.gov/glossary/term/virtual_private_network
    'ipsec-vpn': { name: 'VPN', full: 'Virtual private network', how: 'network#ike.points:1 +more:3 network#s2s.points:1', ex: 'network#ike.breaks:3', not: 'AWS Client VPN', texts: 'network#s2s network#ike network#up', also: 'virtual-private-gateway customer-gateway vpn-traffic-selector asymmetric-routing' },
    'client-vpn': { name: 'Client VPN', not: 'a Site-to-Site VPN', texts: 'network#cvpn', also: 'split-tunnel' },
    'vpc-peering': { how: '1', ex: '1-2', vs: '1 +2', not: 'a transit gateway', texts: 'network#peer' },
    'transit-gateway': { how: '2', vs: '1 +2', not: 'VPC peering', texts: 'network#tgw' },
    'direct-connect': { name: 'Direct Connect', how: '2', not: 'a Site-to-Site VPN', texts: 'network#dx' },
    bgp: { not: 'a static route', texts: 'network#bgp' },
    overlap: { name: 'Overlapping address ranges', what: 'network#overlap.what:1-2', how: 'network#overlap.breaks:1 network#overlap.points:2', ex: 'network#overlap.breaks:2', vs: '-', texts: 'network#overlap' },
    ospf: { name: 'OSPF', full: 'Open Shortest Path First', what: 'network#ospf.what:1', how: 'network#ospf.what:2-3', ex: 'network#ospf.points:4', vs: 'network#ospf.points:1/2', not: 'BGP', texts: 'network#ospf' },

    // cdn
    cdn: { full: 'Content delivery network', how: 'web#cf-basics.deep:1/2 +web#cf-basics.points:1 +web#cf-basics.deep:3/2', ex: 'cloudfront-invalidation.ex:1-2', vs: 'cloudfront.vs:1 +cloudfront.vs:2', not: 'a load balancer', texts: 'web#cf-basics' },
    cloudfront: { how: '1-2', vs: 'network#ga.points:2', not: 'Global Accelerator', texts: 'web#cf-basics chg-cdn' },
    'cloudfront-origin': { name: 'CloudFront origin', how: '1', vs: '1-2' },
    'cloudfront-behavior': { how: 'web#cf-basics.deep:2/2', ex: 'web#cf-basics.breaks:1/3', vs: 'cache-key.short:1', not: 'the cache key', texts: 'web#cf-basics', also: 'cache-key' },
    'cache-control': { how: 'web#web-cache.more:1', vs: 'etag.short:1-2', not: 'an `ETag`', texts: 'web#web-cache' },
    'cloudfront-invalidation': { name: 'CloudFront invalidation', vs: '2', not: 'S3 Versioning' },
    'cf-errors': { name: 'CloudFront 502, 503 and 504', what: 'web#cf-5xx.what:1-2', how: 'web#cf-5xx.points:5', ex: 'web#cf-5xx.breaks:1', vs: '-', texts: 'web#cf-5xx' },
    'cf-403': { name: 'CloudFront 403', what: 'web#cf-403.what:1-2', how: 'web#cf-403.checks:1', ex: 'web#cf-403.breaks:3/2', vs: '-', texts: 'web#cf-403', also: 'web-waf' },
    oac: { how: 'web#cf-oac.points:1 web#cf-oac.points:4', ex: 'web#cf-oac.breaks:1', vs: '-', texts: 'web#cf-oac' },
    'global-accelerator': { name: 'Global Accelerator', what: 'network#ga.what:1', how: 'network#ga.what:2', ex: '1', vs: 'network#ga.points:1 +1-2', not: 'CloudFront', texts: 'network#ga' },

    // net-tools
    curl: { how: '2', not: '`nc` or `dig`', texts: 'network#curl' },
    dig: { how: '1', ex: '1', not: '`nslookup`', texts: 'network#dig', also: 'nslookup' },
    nc: { vs: 'network#ping.points:1', not: '`ping`', texts: 'network#nc' },
    ss: { how: '1-2', ex: '1-2', vs: '1', not: '`ps`' },
    ping: { how: '2', not: 'a port test', texts: 'network#ping', also: 'icmp' },
    traceroute: { how: '1', not: '`mtr`', texts: 'network#trace' },
    mtr: { how: '1', not: '`traceroute`' },
    tcpdump: { how: '1-2', not: 'Wireshark', also: 'wireshark' },
    'openssl-s-client': { name: '`openssl s_client`', how: '1', not: '`curl -v`', texts: 'network#openssl' },
    iperf3: { ex: 'network#iperf.breaks:2/1-2', not: '`ping`', texts: 'network#iperf' }
  },
  titles: {
    'network#open': 'From a web address to the page',
    'network#path': 'The path of a request in AWS',
    'network#numbers': 'Time limits and their numbers',
    'network#up': 'Tunnel up, no traffic',
    'web#web-200': 'A 200 or 202 that hides a failure',
    'chg-tls': 'New: shorter certificate lifetimes',
    'chg-cdn': 'New in CloudFront'
  },
  short: {
    net: 'ec2 s3 ssh mac-address'
  },
  drop: 'network#open.what:2 network#dns.deep:1/1 osi-model.vs:1 osi-model.test:1 dhcp.test:1 port.test:1 private-ip-range.test:1 gateway-load-balancer.test:1-2 ' +
    'public-subnet.test:1 resolver-endpoint.test:1 udp.test:2-3 tcp.more:1 ttl.vs:1 dns-record.vs:2 tls.vs:1 tls.test:3 mtu.test:2 http.more:3 http2.vs:1 http-503.more:2 ' +
    'http-504.ex:2 cloudfront.vs:1-2 privatelink.more:2 iperf3.ex:1-2 global-accelerator.more:1 network#r53pol.what:1',
  rows: {
    facts: {
      ports: [
        ['15', 'port', 'Port 22', 'SSH', 'network#ports.deep:5'],
        ['15', 'port', 'Port 53', 'DNS, UDP and TCP', 'network#ports.deep:5'],
        ['15', 'port', 'Port 80', 'HTTP', 'network#ports.deep:5'],
        ['15', 'port', 'Port 443', 'HTTPS', 'network#ports.deep:5'],
        ['60', 'port', 'Port 3306', 'MySQL', 'network#ports.deep:5'],
        ['60', 'port', 'Port 5432', 'PostgreSQL', 'network#ports.deep:5'],
        ['60', 'port', 'Port 3389', 'Remote Desktop', 'network#ports.deep:5'],
        ['full', 'port', 'Port 1433', 'SQL Server', 'network#ports.deep:5'],
        ['full', 'bgp', 'TCP 179', 'BGP', 'bgp.more:1'],
        ['60', 'ipsec-vpn', 'UDP 500, UDP 4500, IP protocol 50', 'IPsec VPN', 'network#ike.points:3 network#ike.what:1'],
        ['60', 'ephemeral-port', 'network#numbers.table:10']
      ],
      codes: [
        ['full', 'http-status-code', '400', 'Bad Request: the server will not process the request as sent', 'http-400.short'],
        ['full', 'http-status-code', '401', 'Unauthorized: lacks valid credentials', 'http-401.short'],
        ['full', 'http-status-code', '403', 'Forbidden: understood, but the server refuses', 'http-403.short'],
        ['60', 'http-status-code', '404', 'Not Found: nothing at that path, or the server does not want to say', 'http-404.short'],
        ['60', 'http-status-code', '429', 'Too Many Requests', 'http-429.short'],
        ['60', 'http-status-code', '500', 'Internal Server Error', 'http-500.short'],
        ['15', 'http-502', '502', 'Bad Gateway: the server behind sent an invalid response or closed the connection', 'http-502.short http-502.more:1'],
        ['15', 'http-503', '503', 'Service Unavailable: overloaded, or no registered targets', 'http-503.short http-503.more:1 http-503.more:3'],
        ['15', 'http-504', '504', 'Gateway Timeout: the server behind did not answer in time', 'http-504.short http-504.more:1']
      ],
      addresses: [
        ['60', 'private-ip-range', 'Private ranges', '10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16', 'network#ip.points:5'],
        ['60', 'cidr', '0.0.0.0/0', 'Every IPv4 address', 'cidr.more:3'],
        ['60', 'cidr', '/24', '256 addresses, 251 in AWS', 'network#cidr.table:5'],
        ['60', 'cidr', '/28', '16 addresses, 11 in AWS', 'network#cidr.table:1'],
        ['60', 'dhcp', '169.254.x.x', 'A laptop got no real address from DHCP', 'network#ip.breaks:3']
      ],
      limits: [
        ['15', 'time-limits', 'network#numbers.table:2'],
        ['15', 'time-limits', 'network#numbers.table:1/1'],
        ['60', 'time-limits', 'network#numbers.table:4'],
        ['60', 'time-limits', 'network#numbers.table:5'],
        ['60', 'mtu', 'network#numbers.table:11'],
        ['60', 'subnet', 'network#numbers.table:12']
      ]
    },
    commands: [
      ['15', 'dig', '`dig name type`', 'The records, their TTLs, and which server answered', 'dig.short dig.more:1'],
      ['15', 'nc', '`nc -zv host port`', 'Whether a port accepts connections', 'nc.short'],
      ['15', 'curl', '`curl -v URL`', 'Each step of a request, and which step failed', 'curl.short curl.more:2'],
      ['15', 'ss', '`sudo ss -tlnp`', 'TCP: what is listening on which port, and which process owns it', 'ss.more:1-2'],
      ['60', 'ping', '`ping -c 4 203.0.113.10`', 'Round-trip time and packet loss', 'ping.short ping.more:1 ping.ex:1'],
      ['60', 'traceroute', '`sudo traceroute -T -p 443 host`', 'Each router hop on the path', 'traceroute.short network#trace.checks:3'],
      ['60', 'mtr', '`mtr -r -c 100 host`', 'Loss and latency for each hop', 'mtr.short mtr.more:1'],
      ['60', 'tcpdump', '`sudo tcpdump -i any -nn host 203.0.113.10 and port 443`', 'The packets to and from this host and port', 'tcpdump.short tcpdump.more:1'],
      ['60', 'openssl-s-client', '`openssl s_client -connect app.example.com:443 -servername app.example.com`', 'The certificate chain and the verification result', 'openssl-s-client.short openssl-s-client.ex:1'],
      ['60', 'default-gateway', '`ip addr`, `ip route`', 'Addresses, routes', 'ip-link.vs:1'],
      ['60', 'arp', '`ip neigh`', 'Which MAC address belongs to which IP address', 'network#switch.checks:2']
    ],
    pairs: [
      ['15', 'tcp', 'TCP and UDP', 'network#tcpudp.points:1'],
      ['15', 'connection-refused', 'Refused and timeout', 'network#handshake.points:2-3'],
      ['15', 'security-group', 'Security group and network ACL', 'network#sgnacl.points:1-2'],
      ['60', 'http-status-code', '401 and 403', 'network#http.points:1-2'],
      ['15', 'http-504', '502 and 504', 'network#http.points:3-4'],
      ['15', 'alb', 'ALB and NLB', 'network#elb.points:1-2'],
      ['60', 'subnet', 'Public and private subnet', 'network#subnet.what:2'],
      ['60', 'nat-gateway', 'Internet gateway and NAT gateway', 'nat-gateway.vs:1 internet-gateway.vs:1'],
      ['60', 'ip-address', 'IP address and MAC address', 'mac-address.vs:1-2'],
      ['60', 'nxdomain', '`NXDOMAIN` and `SERVFAIL`', 'network#dig.points:1 network#dig.points:3'],
      ['60', 'cname', 'CNAME and alias record', 'network#records.points:1-2'],
      ['60', 'proxy', 'Forward and reverse proxy', 'network#proxy.points:1'],
      ['60', 'ttl', 'TTL in DNS and in packets', 'ttl.short'],
      ['60', 'certificate', 'Certificate and private key', 'certificate.vs:1-2'],
      ['60', 'switch', 'Switch and router', 'network#switch.points:1-2'],
      ['60', 'gateway-endpoint', 'Gateway and interface endpoint', 'network#ife.points:1-2'],
      ['60', 'transit-gateway', 'Peering and transit gateway', 'vpc-peering.vs:1-2'],
      ['60', 'direct-connect', 'Direct Connect and VPN', 'network#dx.points:1 direct-connect.vs:1'],
      ['60', 'ospf', 'OSPF and BGP', 'network#ospf.what:1 network#ospf.points:1/2'],
      ['60', 'global-accelerator', 'CloudFront and Global Accelerator', 'network#ga.points:1-2']
    ]
  }
};
