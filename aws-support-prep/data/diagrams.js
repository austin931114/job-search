// Diagrams for the study guide and the quiz feedback. Original drawings, written as SVG so they
// stay sharp at any size, follow the light or dark theme, and work offline.
// Each diagram lists the quiz questions it explains (qs), so a missed question can show it.
(function () {
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }

  // Line styles, chosen by the first character of a label line:
  // * bold, = regular, ~ regular small, ` code, ! small red, + small green, # large bold, none = small muted.
  var LH = { '*': 17, '=': 17, '~': 16, '`': 15, '!': 15, '+': 15, '#': 26, '': 15 };
  var CL = { '*': 'tb', '=': '', '~': 'tl', '`': 'tm', '!': 'ts t-bad', '+': 'ts t-good', '#': 'tt huge', '': 'ts' };
  function kind(l) { var c = String(l).charAt(0); return '*=~`!+#'.indexOf(c) >= 0 && c ? c : ''; }
  function strip(l) { return kind(l) ? String(l).slice(1) : String(l); }

  function lines(cx, cy, ls, anchor) {
    var hs = ls.map(function (l) { return LH[kind(l)]; });
    var top = cy - hs.reduce(function (a, b) { return a + b; }, 0) / 2, out = '';
    ls.forEach(function (l, i) {
      top += hs[i];
      out += '<text class="' + (anchor || 'tc') + ' ' + CL[kind(l)] + '" x="' + cx + '" y="' + (top - 4) + '">' + esc(strip(l)) + '</text>';
    });
    return out;
  }
  function box(x, y, w, h, cls, ls, r) {
    return '<rect class="box ' + (cls || '') + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 10 : r) + '"/>' +
      (ls ? lines(x + w / 2, y + h / 2, ls) : '');
  }
  function rect(x, y, w, h, cls, r) {
    return '<rect class="' + cls + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 10 : r) + '"/>';
  }
  function txt(x, y, s, anchor) {
    return '<text class="' + (anchor || '') + ' ' + CL[kind(s)] + '" x="' + x + '" y="' + y + '">' + esc(strip(s)) + '</text>';
  }
  function path(d, cls) { return '<path class="ln ' + (cls || '') + '" d="' + d + '"/>'; }
  function arrow(d, cls) { return path(d, 'ar ' + (cls || '')); }
  function zone(x, y, w, h, label, cls) {
    return rect(x, y, w, h, 'zone ' + (cls || ''), 12) + (label ? txt(x + 12, y + 20, label) : '');
  }
  // A message between two lifelines in a sequence diagram.
  function msg(x1, x2, y, label, dashed) {
    var dir = x2 > x1 ? 1 : -1;
    return arrow('M' + (x1 + dir * 3) + ' ' + y + ' H' + (x2 - dir * 4), dashed ? 'dash' : '') + txt((x1 + x2) / 2, y - 6, '~' + label, 'tc');
  }

  var D = {};

  // ---------------------------------------------------------------- networking
  D['net-request'] = {
    title: 'Opening https://www.example.com',
    caption: 'Four steps, and each one fails in its own way. DNS fails with a name error. TCP times out or is refused. TLS shows a certificate warning. HTTP returns a status code. Before it sends the request, the browser checks the certificate\'s dates, its trust chain, and that the hostname is in it.',
    w: 760, h: 474,
    qs: ['net-01', 'net-04', 'net-05', 'net-19', 'net-28', 'net-31', 'net-32'],
    body: function () {
      var B = 92, R = 286, N = 478, S = 668, s = '';
      s += rect(4, 66, 752, 130, 'band blue', 10) + rect(4, 202, 752, 94, 'band green', 10) + rect(4, 302, 752, 94, 'band purple', 10) + rect(4, 402, 752, 66, 'band orange', 10);
      s += txt(14, 84, '*1 DNS') + txt(14, 220, '*2 TCP') + txt(14, 320, '*3 TLS') + txt(14, 420, '*4 HTTP');
      [B, R, N, S].forEach(function (x) { s += '<line class="life" x1="' + x + '" y1="56" x2="' + x + '" y2="466"/>'; });
      s += box(7, 10, 170, 46, 'gray', ['*Browser', 'your computer']);
      s += box(201, 10, 170, 46, '', ['*Recursive resolver', 'ISP or VPC resolver']);
      s += box(393, 10, 170, 46, '', ['*DNS name servers', 'root, TLD, authoritative']);
      s += box(583, 10, 170, 46, '', ['*Web server', 'or load balancer, port 443']);
      s += msg(B, R, 106, 'A record for www.example.com?');
      s += msg(R, N, 132, 'root → TLD → authoritative');
      s += msg(N, R, 158, 'A 203.0.113.10, TTL 300', true);
      s += msg(R, B, 184, 'answer, cached for the TTL', true);
      s += msg(B, S, 238, 'SYN');
      s += msg(S, B, 262, 'SYN-ACK', true);
      s += msg(B, S, 286, 'ACK');
      s += msg(B, S, 338, 'ClientHello');
      s += msg(S, B, 362, 'ServerHello + certificate', true);
      s += msg(B, S, 386, 'Finished: keys agreed');
      s += msg(B, S, 436, 'GET /  (encrypted)');
      s += msg(S, B, 458, '200 OK + HTML', true);
      return s;
    }
  };

  D['net-triage'] = {
    title: 'Where does the connection fail?',
    caption: 'Test one layer at a time, from the name down to the HTTP reply. The first test that fails tells you where to look. A timeout means packets are dropped on the way. A refusal means the host answered but nothing listens on that port.',
    w: 760, h: 390,
    qs: ['net-07', 'net-08', 'net-13', 'net-34', 'net-16', 'net-17', 'net-21', 'lin-26', 'lin-33', 'core-38', 'net-29', 'net-30'],
    body: function () {
      var s = '';
      s += box(20, 12, 230, 40, 'gray', ['*The site does not load']);
      s += arrow('M135 52 V78');
      s += box(20, 82, 230, 52, 'blue', ['*Does the name resolve?', '`dig www.example.com']);
      s += arrow('M135 134 V160') + txt(143, 152, 'yes');
      s += box(20, 164, 230, 52, 'blue', ['*Does the port accept TCP?', '`nc -zv host 443']);
      s += arrow('M135 216 V248') + txt(143, 237, 'connects');
      s += box(20, 252, 230, 52, 'blue', ['*Does TLS succeed?', '`curl -v https://host']);
      s += arrow('M135 304 V330') + txt(143, 322, 'yes');
      s += box(20, 334, 230, 44, 'blue', ['*Read the HTTP status']);
      s += arrow('M250 108 H326') + txt(288, 101, 'no', 'tc');
      s += box(330, 86, 420, 44, 'red', ['*DNS: a name error or the wrong address', 'Check the record, the resolver, and the TTL cache']);
      s += path('M250 190 H286') + arrow('M286 190 V164 H326') + arrow('M286 190 V216 H326');
      s += box(330, 142, 420, 44, 'orange', ['*Times out: packets are dropped on the path', 'Security group, network ACL, route table, host firewall']);
      s += box(330, 194, 420, 44, 'orange', ['*Refused: the host answers, nothing listens', 'Is the service running on that port? Check with ss -tlnp']);
      s += arrow('M250 278 H326') + txt(288, 271, 'no', 'tc');
      s += box(330, 256, 420, 44, 'orange', ['*Certificate problem', 'Expired, an untrusted chain, or the hostname is not in it']);
      s += arrow('M250 356 H326');
      s += box(330, 334, 420, 44, 'gray', ['*4xx: the request side  ·  5xx: the server side', '403 denied · 429 throttled · 502 bad reply · 504 timeout']);
      return s;
    }
  };

  // ---------------------------------------------------------------- linux
  D['linux-boot'] = {
    title: 'How Linux boots, and what you see when it stops',
    caption: 'Each step hands over to the next. On EC2 you cannot see the screen, so read the instance\'s system log or take a console screenshot to find the step where boot stopped.',
    w: 760, h: 190,
    qs: ['lin-01', 'lin-22', 'lin-32'],
    body: function () {
      var xs = [14, 164, 314, 464, 614], s = '';
      var st = [['*Firmware', 'UEFI or BIOS'], ['*Bootloader', 'GRUB'], ['*Kernel', 'initramfs finds root'], ['*systemd', 'PID 1, starts units'], ['*Services, login', 'sshd, your app']];
      var cl = [['=No bootable device', 'disk or boot mode'], ['`grub rescue>', 'config not found'], ['=Kernel panic', 'cannot mount root fs'], ['=Emergency mode', 'often bad /etc/fstab'], ['=Unit failed', '`journalctl -u name']];
      xs.forEach(function (x, i) {
        s += box(x, 24, 132, 58, 'green', st[i]);
        if (i < 4) s += arrow('M' + (x + 132) + ' 53 H' + (xs[i + 1] - 4));
        s += box(x, 116, 132, 62, 'red', cl[i]);
      });
      s += txt(14, 106, 'If boot stops at this step, you see:');
      return s;
    }
  };

  D['linux-perms'] = {
    title: 'Why a key file needs chmod 400',
    caption: 'The three digits are the owner, the group, and everyone else, and each is read (4) plus write (2) plus execute (1). chmod 400 lets only the owner read the key. SSH refuses a private key that others can read, with "UNPROTECTED PRIVATE KEY FILE". On the server, ~/.ssh needs 700 and authorized_keys needs 600.',
    w: 560, h: 190, narrow: true,
    qs: ['lin-25', 'lin-07'],
    body: function () {
      var s = '<text class="tc tm big" x="280" y="30">chmod 400 key.pem   →   -r--------</text>';
      var groups = [['Owner', [1, 0, 0], '4 + 0 + 0 = 4'], ['Group', [0, 0, 0], '0 + 0 + 0 = 0'], ['Others', [0, 0, 0], '0 + 0 + 0 = 0']];
      groups.forEach(function (g, gi) {
        var x0 = 20 + gi * 180;
        s += box(x0, 48, 160, 124, '', null, 12);
        s += txt(x0 + 80, 70, '*' + g[0], 'tc');
        ['r', 'w', 'x'].forEach(function (b, j) {
          var cx = x0 + 14 + j * 46, on = g[1][j];
          s += box(cx, 82, 40, 34, on ? 'blue' : 'gray', [on ? '*' + b : '=-'], 8);
          s += txt(cx + 20, 132, ['4', '2', '1'][j], 'tc');
        });
        s += txt(x0 + 80, 158, '*' + g[2], 'tc');
      });
      return s;
    }
  };

  // ---------------------------------------------------------------- AWS core
  D['aws-vpc'] = {
    title: 'A VPC with a public and a private subnet',
    caption: 'A subnet is public when its route table sends 0.0.0.0/0 to an internet gateway. Instances in the private subnet reach the internet through the NAT gateway, which allows outbound connections only. Security groups sit on each instance and are stateful. Network ACLs sit at the subnet edge and are stateless, so they need rules in both directions, including ephemeral ports.',
    w: 760, h: 432,
    qs: ['core-25', 'core-02', 'core-27', 'core-05', 'core-16', 'net-39', 'net-40', 'db-03', 'lin-31', 'core-37'],
    body: function () {
      var s = '';
      s += rect(10, 92, 740, 312, 'zone solid', 14) + txt(24, 114, '*VPC 10.0.0.0/16');
      s += rect(24, 124, 346, 268, 'box green', 12) + txt(38, 146, '*Public subnet 10.0.1.0/24') + txt(38, 164, '0.0.0.0/0 → internet gateway');
      s += rect(392, 124, 344, 268, 'box blue', 12) + txt(406, 146, '*Private subnet 10.0.2.0/24') + txt(406, 164, '0.0.0.0/0 → NAT gateway');
      s += txt(38, 380, 'Network ACL: at the subnet edge, stateless') + txt(406, 380, 'Network ACL: at the subnet edge, stateless');
      s += box(200, 8, 180, 36, 'gray', ['*Internet']);
      s += box(200, 72, 180, 40, 'purple', ['*Internet gateway']);
      s += box(170, 196, 160, 50, '', ['*Load balancer', 'ALB']);
      s += box(170, 296, 160, 50, '', ['*NAT gateway', 'outbound only']);
      s += rect(458, 184, 204, 74, 'zone orange-o', 12) + txt(560, 178, 'security group: stateful, on the instance', 'tc');
      s += box(470, 196, 180, 50, '', ['*EC2 instance', 'your application']);
      s += box(470, 296, 180, 50, '', ['*RDS database', 'no internet access']);
      s += arrow('M250 44 V68', 'blue') + arrow('M250 112 V192', 'blue') + arrow('M330 221 H466', 'blue');
      s += arrow('M560 246 V272 H250 V292', 'orange dash') + arrow('M330 321 H350 V116', 'orange dash') + arrow('M350 72 V48', 'orange dash');
      s += path('M24 420 H52', 'blue thick') + txt(60, 424, 'Inbound: a user request');
      s += path('M230 420 H258', 'orange dash thick') + txt(266, 424, 'Outbound only: updates and API calls');
      return s;
    }
  };

  D['aws-iam'] = {
    title: 'How IAM decides (simplified, one account)',
    caption: 'An explicit Deny anywhere ends the decision. Guardrails such as service control policies and permissions boundaries only set the maximum: they never grant access by themselves. Without an Allow from an identity-based or resource-based policy, the answer is the default Deny. Across accounts, both sides must allow the request.',
    w: 760, h: 220,
    qs: ['core-07', 'ml-13', 'ml-30', 'core-35'],
    body: function () {
      var s = '';
      s += box(10, 40, 120, 70, 'gray', ['*Request', 'principal, action,', 'resource']);
      s += box(160, 40, 170, 70, 'blue', ['*1. Explicit Deny?', 'in any policy', 'that applies']);
      s += box(370, 40, 180, 70, 'blue', ['*2. Guardrails allow?', 'SCPs, RCPs, permissions', 'boundary, session policy']);
      s += box(590, 40, 160, 70, 'blue', ['*3. A policy allows?', 'identity-based or', 'resource-based']);
      s += arrow('M130 75 H156') + arrow('M330 75 H366') + txt(348, 68, 'no', 'tc') + arrow('M550 75 H586') + txt(568, 68, 'yes', 'tc');
      s += arrow('M245 110 V150') + txt(253, 135, 'yes');
      s += box(175, 154, 140, 50, 'red', ['*Deny', 'explicit deny wins']);
      s += arrow('M460 110 V150') + txt(468, 135, 'no');
      s += box(390, 154, 140, 50, 'red', ['*Deny', 'implicit']);
      s += arrow('M620 110 V150') + txt(612, 135, 'yes', 'te');
      s += box(580, 154, 80, 50, 'green', ['*Allow']);
      s += arrow('M710 110 V150') + txt(718, 135, 'no');
      s += box(670, 154, 80, 50, 'red', ['*Deny', 'no allow']);
      return s;
    }
  };

  // ---------------------------------------------------------------- databases
  D['db-rds'] = {
    title: 'RDS Multi-AZ and read replicas solve different problems',
    caption: 'A Multi-AZ DB instance keeps a synchronous standby in a second Availability Zone for failover; the standby serves no reads. A read replica receives changes asynchronously, can fall behind, and serves read traffic. Multi-AZ DB clusters, a different deployment type, do have readable standbys.',
    w: 760, h: 272,
    qs: ['db-01', 'db-02', 'db-09', 'db-25'],
    body: function () {
      var s = '';
      s += '<line class="life" x1="380" y1="8" x2="380" y2="262"/>';
      s += txt(20, 24, '*Multi-AZ DB instance: availability');
      s += box(120, 40, 140, 40, 'gray', ['*Application']);
      s += zone(20, 112, 166, 130, 'AZ a') + zone(196, 112, 166, 130, 'AZ b');
      s += box(40, 150, 126, 50, 'blue', ['*Primary', 'reads and writes']);
      s += box(216, 150, 126, 50, 'gray', ['*Standby', 'serves no reads']);
      s += arrow('M166 175 H212', 'thick') + txt(189, 168, 'sync', 'tc');
      s += arrow('M190 80 V96 H103 V146') + txt(200, 101, 'endpoint (a DNS name)');
      s += txt(191, 262, 'On failure, the endpoint moves to the standby', 'tc');
      s += txt(410, 24, '*Read replica: read scaling');
      s += box(510, 40, 140, 40, 'gray', ['*Application']);
      s += box(410, 150, 130, 50, 'blue', ['*Primary', 'writes']);
      s += box(610, 150, 130, 50, 'green', ['*Read replica', 'reads only']);
      s += arrow('M540 175 H606', 'dash') + txt(573, 168, 'async', 'tc');
      s += arrow('M550 80 V110 H475 V146') + txt(512, 104, 'writes', 'tc');
      s += arrow('M610 80 V110 H675 V146') + txt(642, 104, 'reads', 'tc');
      s += txt(575, 228, 'Can lag. Can be in another AZ or Region.', 'tc');
      s += txt(575, 246, 'Promote it to make it a standalone instance.', 'tc');
      return s;
    }
  };

  D['db-aurora'] = {
    title: 'Aurora: many instances, one shared volume',
    caption: 'Aurora keeps six copies of the data across three Availability Zones in one cluster volume that every instance reads. If the writer fails, a reader is promoted and the cluster endpoint follows it, so applications should write to the cluster endpoint, not to an instance.',
    w: 760, h: 270,
    qs: ['db-26', 'db-11'],
    body: function () {
      var s = '';
      s += box(40, 10, 200, 44, 'blue', ['*Cluster endpoint', 'writes, follows the writer']);
      s += box(300, 10, 420, 44, 'green', ['*Reader endpoint', 'reads, spread across the replicas']);
      s += box(60, 86, 160, 46, 'blue', ['*Writer', 'AZ a']);
      s += box(320, 86, 160, 46, 'green', ['*Reader replica', 'AZ b']);
      s += box(540, 86, 160, 46, 'green', ['*Reader replica', 'AZ c']);
      s += arrow('M140 54 V82') + arrow('M400 54 V82') + arrow('M620 54 V82');
      s += box(30, 168, 700, 92, 'purple', null, 12) + txt(380, 190, '*Cluster volume: one storage layer shared by every instance', 'tc');
      [[140, 'AZ a'], [400, 'AZ b'], [620, 'AZ c']].forEach(function (a) {
        s += path('M' + a[0] + ' 136 V164', 'ar2');
        s += box(a[0] - 44, 204, 40, 26, '', ['copy'], 6) + box(a[0] + 4, 204, 40, 26, '', ['copy'], 6);
        s += txt(a[0], 248, a[1], 'tc');
      });
      return s;
    }
  };

  D['db-dynamo'] = {
    title: 'A hot partition throttles while the table has room',
    caption: 'DynamoDB hashes the partition key to choose a partition. One partition serves at most 1,000 write units and 3,000 read units per second. When one key takes most of the traffic, its partition throttles even though the table as a whole is far below its capacity. Spread the load with a key that has many distinct values.',
    w: 760, h: 270,
    qs: ['db-14', 'db-27', 'db-28'],
    body: function () {
      var s = '', rows = [62, 134, 206];
      s += box(10, 40, 180, 44, 'gray', ['*PutItem', '`customer#7  ·  100/s']);
      s += box(10, 112, 180, 44, 'gray', ['*PutItem', '`customer#42  ·  1,200/s']);
      s += box(10, 184, 180, 44, 'gray', ['*PutItem', '`customer#19  ·  100/s']);
      s += box(230, 106, 160, 56, 'purple', ['*hash(partition key)', 'picks the partition']);
      s += arrow('M190 62 L226 116') + arrow('M190 134 H226', 'thick') + arrow('M190 206 L226 152');
      s += arrow('M390 122 L424 70') + arrow('M390 134 H424', 'thick') + arrow('M390 146 L424 198');
      rows.forEach(function (y, i) {
        s += txt(430, y + 4, '*Partition ' + (i + 1));
        s += rect(530, y - 9, 200, 18, 'box gray', 9);
      });
      s += rect(530, 53, 15, 18, 'fill-blue', 4) + txt(552, 66, '100 WCU');
      s += rect(530, 125, 180, 18, 'fill-bad', 9) + txt(530, 162, '!1,200 WCU: over the limit, throttled');
      s += rect(530, 197, 15, 18, 'fill-blue', 4) + txt(552, 210, '100 WCU');
      s += path('M680 40 V148 M680 168 V226', 'dash') + txt(680, 33, '1,000 WCU per partition', 'tc');
      s += txt(430, 252, 'Table: 3,000 WCU provisioned, about 1,400 used');
      return s;
    }
  };

  // ---------------------------------------------------------------- analytics
  D['an-lake'] = {
    title: 'A data lake on S3, from stream to SQL',
    caption: 'Kinesis and Firehose land the data in S3. A Glue crawler records the schema and the partitions in the Data Catalog. Athena and Redshift Spectrum then query the files where they are. Partitioned Parquet means each query reads less data, and Athena bills by the data it scans.',
    w: 760, h: 268,
    qs: ['an-23', 'an-08', 'an-09', 'an-10', 'an-24', 'an-18', 'an-19', 'an-22'],
    body: function () {
      var s = '';
      s += box(10, 30, 120, 70, 'gray', ['*Producers', 'apps, logs,', 'devices']);
      s += box(150, 30, 150, 70, 'orange', ['*Kinesis Data', '*Streams', 'shards, records expire']);
      s += box(320, 30, 150, 70, 'orange', ['*Data Firehose', 'buffers by size', 'or by time']);
      s += box(490, 22, 260, 86, 'green', ['*Amazon S3 data lake', '`sales/year=2026/month=12/', 'Parquet, partitioned by date']);
      s += arrow('M130 65 H146') + arrow('M300 65 H316') + arrow('M470 65 H486');
      s += arrow('M655 108 V146') + txt(663, 132, 'reads');
      s += box(560, 150, 190, 56, 'purple', ['*Glue crawler', 'finds schema and partitions']);
      s += box(330, 150, 200, 56, 'purple', ['*Glue Data Catalog', 'tables, columns, partitions']);
      s += arrow('M560 178 H534');
      s += box(60, 130, 220, 50, 'blue', ['*Athena', 'SQL on S3, pay per data scanned']);
      s += box(60, 200, 220, 50, 'blue', ['*Redshift Spectrum', 'Redshift SQL on S3 tables']);
      s += path('M330 178 H306') + arrow('M306 178 V155 H284') + arrow('M306 178 V225 H284');
      s += path('M170 130 V118 H600 V112', 'dash ar') + txt(330, 136, 'queries read the files in place');
      return s;
    }
  };

  D['an-redshift'] = {
    title: 'Inside a provisioned Redshift cluster',
    caption: 'The leader node plans each query and sends the steps to the compute nodes, which store the data in slices and run the steps in parallel. KEY distribution puts rows with the same key on the same slice, so joins on that key move no data. ALL copies a small table to every node. EVEN spreads rows round-robin.',
    w: 760, h: 274,
    qs: ['an-01', 'an-02', 'an-05', 'db-33'],
    body: function () {
      var s = '';
      s += box(290, 8, 180, 36, 'gray', ['*SQL client']);
      s += path('M380 48 V76', 'ar2');
      s += box(230, 80, 300, 56, 'purple', ['*Leader node', 'plans the query, sends steps, merges results']);
      s += arrow('M300 136 V158 H140 V176') + arrow('M380 136 V176') + arrow('M460 136 V158 H620 V176');
      [30, 270, 510].forEach(function (x, i) {
        s += box(x, 180, 220, 86, 'blue', null, 12) + txt(x + 110, 200, '*Compute node ' + (i + 1), 'tc');
        s += box(x + 16, 214, 88, 38, '', ['=Slice'], 8) + box(x + 116, 214, 88, 38, '', ['=Slice'], 8);
      });
      return s;
    }
  };

  D['an-kinesis'] = {
    title: 'Kinesis Data Streams: shards, keys, and lag',
    caption: 'The partition key decides the shard, so one busy key can overload one shard while the others stay quiet. Each shard takes a fixed amount of writes and reads, so the capacity of a provisioned stream is the sum of its shards. Iterator age measures how far a consumer is behind the newest record: if it keeps rising, the consumer is too slow.',
    w: 760, h: 250,
    qs: ['an-25', 'an-15', 'an-16', 'an-26'],
    body: function () {
      var s = '', rows = [30, 100, 170];
      s += box(10, 30, 140, 44, 'gray', ['*Producer', '`key user-17']);
      s += box(10, 100, 140, 44, 'gray', ['*Producer', '`key user-42']);
      s += box(10, 170, 140, 44, 'gray', ['*Producer', '`key user-88']);
      s += box(180, 91, 130, 62, 'purple', ['*Hash of the', '*partition key', 'picks the shard']);
      s += arrow('M150 52 L176 104') + arrow('M150 122 H176', 'thick') + arrow('M150 192 L176 140');
      s += arrow('M310 108 L346 54') + arrow('M310 122 H346', 'thick') + arrow('M310 136 L346 188');
      rows.forEach(function (y, i) {
        var hot = i === 1, n = hot ? 8 : (i === 0 ? 3 : 2);
        s += box(350, y, 250, 40, hot ? 'red' : 'teal', null, 10) + txt(364, y + 25, '*Shard ' + (i + 1));
        for (var k = 0; k < n; k++) s += rect(440 + k * 18, y + 14, 12, 12, hot ? 'fill-bad' : 'rec', 3);
      });
      s += txt(592, 96, '!hot shard', 'te');
      s += box(630, 86, 120, 70, 'blue', ['*Consumer', 'Lambda or', 'KCL app']);
      s += arrow('M600 50 L626 100') + arrow('M600 120 H626') + arrow('M600 190 L626 142');
      s += txt(690, 180, 'Iterator age:', 'tc') + txt(690, 196, 'how far behind', 'tc') + txt(690, 212, 'the newest record', 'tc');
      s += txt(475, 238, 'Each shard has a fixed write and read limit', 'tc');
      return s;
    }
  };

  // ---------------------------------------------------------------- AI and ML
  D['ml-rag'] = {
    title: 'Retrieval-augmented generation (RAG)',
    caption: 'RAG puts the most relevant passages of your own documents into the prompt, so answers can follow facts that change without retraining the model. Amazon Bedrock Knowledge Bases runs both lanes for you: it chunks, embeds, stores, retrieves, and adds citations.',
    w: 760, h: 206,
    qs: ['ml-15', 'ml-25', 'ml-18', 'ml-21'],
    body: function () {
      var s = '';
      s += txt(10, 20, '*Ingestion: when the documents change');
      s += box(10, 32, 140, 50, 'gray', ['*Documents', 'in Amazon S3']);
      s += box(185, 32, 140, 50, 'purple', ['*Chunk', 'split into passages']);
      s += box(360, 32, 170, 50, 'teal', ['*Embedding model', 'text to vectors']);
      s += box(565, 32, 185, 50, 'blue', ['*Vector store', 'e.g. OpenSearch Serverless']);
      s += arrow('M150 57 H181') + arrow('M325 57 H356') + arrow('M530 57 H561');
      s += txt(10, 128, '*Each question');
      var row = [['gray', '*Question', 'from the user'], ['teal', '*Embed it', 'same model'], ['blue', '*Retrieve', 'nearest chunks'], ['purple', '*Augment', 'question + chunks'], ['orange', '*Generate', 'foundation model'], ['green', '*Answer', 'with citations']];
      row.forEach(function (r, i) {
        var x = 10 + i * 125;
        s += box(x, 140, 104, 50, r[0], [r[1], r[2]]);
        if (i < 5) s += arrow('M' + (x + 104) + ' 165 H' + (x + 121));
      });
      s += arrow('M657 82 V108 H322 V136') + txt(490, 102, 'search by similarity', 'tc');
      return s;
    }
  };

  D['ml-confusion'] = {
    title: 'Precision and recall, using a fraud model',
    caption: 'Precision looks down the "predicted fraud" column: of the alarms, how many were real. Recall looks along the "actually fraud" row: of the real fraud, how much was caught. Accuracy hides both when one class is rare.',
    w: 560, h: 290, narrow: true,
    qs: ['ml-02', 'ml-03', 'ml-27'],
    body: function () {
      var s = '';
      s += txt(260, 46, '*Predicted fraud', 'tc') + txt(440, 46, '*Predicted not fraud', 'tc');
      s += txt(158, 103, '*Actually fraud', 'te') + txt(158, 183, '*Actually not fraud', 'te');
      s += box(172, 60, 176, 76, 'green', ['#TP', 'fraud caught']);
      s += box(352, 60, 176, 76, 'red', ['#FN', 'fraud missed']);
      s += box(172, 140, 176, 76, 'orange', ['#FP', 'false alarm']);
      s += box(352, 140, 176, 76, 'gray', ['#TN', 'correctly cleared']);
      s += rect(165, 53, 190, 170, 'zone blue-o', 14) + rect(162, 50, 373, 92, 'zone purple-o', 14);
      s += path('M140 250 H164', 'blue thick') + txt(172, 254, 'Precision = TP / (TP + FP): of the alarms, how many were real');
      s += path('M140 274 H164', 'purple thick') + txt(172, 278, 'Recall = TP / (TP + FN): of the real fraud, how much was caught');
      return s;
    }
  };

  D['ml-fit'] = {
    title: 'Underfitting and overfitting',
    caption: 'Training error keeps falling as a model trains. Validation error falls and then rises once the model starts to memorize the training data. The best model is near the lowest validation error. The test set is kept for one final check.',
    w: 560, h: 260, narrow: true,
    qs: ['ml-01', 'ml-04', 'ml-05'],
    body: function () {
      var s = '';
      s += path('M60 24 V214 H540');
      s += '<text class="tc ts" transform="rotate(-90 30 120)" x="30" y="120">Error (loss)</text>';
      s += txt(300, 242, 'Training time (epochs)', 'tc');
      s += path('M286 30 V214', 'dash') + txt(292, 44, 'best point to stop');
      s += path('M70 50 C 140 140, 300 178, 530 192', 'blue thick');
      s += path('M70 46 C 140 104, 220 128, 286 128 S 450 100, 530 76', 'orange thick');
      s += txt(534, 66, '*validation', 'te') + txt(534, 180, '*training', 'te');
      s += txt(150, 42, '*Underfitting', 'tc') + txt(150, 58, 'both errors high', 'tc');
      s += txt(430, 154, '*Overfitting', 'tc') + txt(430, 170, 'the gap grows', 'tc');
      return s;
    }
  };

  // ---------------------------------------------------------------- big data
  D['bd-emr'] = {
    title: 'An Amazon EMR cluster',
    caption: 'The primary node coordinates. Core nodes run tasks and store HDFS data, so removing them can lose data. Task nodes only run tasks, which makes them safe for Spot Instances. Data that must outlive the cluster belongs in S3, not HDFS.',
    w: 760, h: 300,
    qs: ['bd-17', 'bd-02', 'bd-03', 'bd-18', 'bd-11', 'bd-12'],
    body: function () {
      var s = '';
      s += zone(10, 10, 520, 282, '*EMR cluster', 'solid');
      s += box(30, 44, 480, 54, 'purple', ['*Primary node', 'coordinates: YARN ResourceManager, HDFS NameNode']);
      s += path('M145 98 V124') + path('M395 98 V124');
      s += box(30, 128, 230, 70, 'blue', ['*Core node', 'runs tasks, stores HDFS', 'blocks (DataNode)']);
      s += box(280, 128, 230, 70, 'blue', ['*Core node', 'runs tasks, stores HDFS', 'blocks (DataNode)']);
      s += box(30, 214, 230, 62, 'teal', ['*Task node', 'runs tasks, no HDFS']);
      s += box(280, 214, 230, 62, 'teal', ['*Task node', 'safe to run on Spot']);
      s += box(580, 110, 170, 96, 'green', ['*Amazon S3', 'data that outlives', 'the cluster', '`EMRFS or S3A']);
      s += path('M510 163 H576', 'ar2') + path('M510 245 H546 V190 H576', 'ar2');
      return s;
    }
  };

  D['bd-spark'] = {
    title: 'A Spark job: stages, shuffle, and skew',
    caption: 'Transformations are lazy: an action makes the driver build stages and send tasks to the executors, one task per partition. Narrow steps run inside each partition. Wide steps such as groupByKey, join, and repartition shuffle data across the network into a new stage. When one key holds most of the rows, one partition and one task get most of the work.',
    w: 760, h: 300,
    qs: ['bd-04', 'bd-05', 'bd-06', 'bd-07', 'bd-08', 'bd-09', 'bd-16', 'bd-19'],
    body: function () {
      var s = '', ys = [68, 120, 172, 224], ends = [90, 168, 246];
      s += box(10, 112, 150, 76, 'purple', ['*Driver', 'builds stages,', 'schedules tasks']);
      s += arrow('M160 150 H186');
      s += zone(190, 14, 230, 272, '*Stage 1: narrow steps', 'solid') + txt(202, 52, 'filter, map: no data moves');
      s += zone(530, 14, 220, 272, '*Stage 2: after the shuffle', 'solid') + txt(542, 52, 'groupByKey, join, repartition');
      ys.forEach(function (y) { ends.forEach(function (e) { s += path('M396 ' + (y + 20) + ' L552 ' + e); }); });
      ys.forEach(function (y) { s += box(214, y, 182, 40, 'blue', ['=partition → task']); });
      s += box(552, 70, 176, 40, 'green', ['=partition → task']);
      s += box(552, 122, 176, 92, 'red', ['*Skewed partition', 'one key has most rows:', 'one slow task']);
      s += box(552, 226, 176, 40, 'green', ['=partition → task']);
      s += rect(437, 18, 76, 40, 'box', 8) + txt(475, 35, '*Shuffle', 'tc') + txt(475, 50, 'network', 'tc');
      return s;
    }
  };

  // ---------------------------------------------------------------- support and principles
  D['sup-incident'] = {
    title: 'The life of an incident',
    caption: 'Restore service first and find the cause after. Then write a blameless post-incident analysis, which Amazon calls a correction of error (COE), and turn its lessons into fixes, alarms, and runbooks.',
    w: 760, h: 186,
    qs: [],
    body: function () {
      var s = '', xs = [5, 133, 261, 389, 517, 645];
      var st = [['gray', '*1 Detect', 'alarm or a', 'customer report'], ['blue', '*2 Engage', 'own it, set', 'update times'], ['orange', '*3 Mitigate', 'restore service', 'first'], ['green', '*4 Resolve', 'fix the cause,', 'confirm with data'], ['purple', '*5 Learn', 'post-incident', 'analysis (COE)'], ['teal', '*6 Prevent', 'fix the system,', 'add alarms']];
      s += path('M5 32 V24 H499 V32') + txt(252, 16, 'During the incident', 'tc');
      s += path('M517 32 V24 H755 V32') + txt(636, 16, 'After it', 'tc');
      xs.forEach(function (x, i) {
        s += box(x, 40, 110, 78, st[i][0], st[i].slice(1));
        if (i < 5) s += arrow('M' + (x + 110) + ' 79 H' + (xs[i + 1] - 4));
      });
      s += arrow('M700 118 V150 H60 V122') + txt(380, 170, 'Each incident should make the next one less likely or shorter', 'tc');
      return s;
    }
  };

  D['lp-star'] = {
    title: 'A STAR answer, with time where it counts',
    caption: 'Amazon calls STAR one way to structure an answer, not a rule. The widths are a rule of thumb, not Amazon guidance: keep the setup short, spend most of the time on what you did, and end with a result you can measure.',
    w: 760, h: 140,
    qs: [],
    body: function () {
      var s = '';
      s += box(10, 20, 109, 60, 'blue', ['#S', 'Situation'], 8);
      s += box(121, 20, 72, 60, 'teal', ['#T', 'Task'], 8);
      s += box(195, 20, 405, 60, 'green', ['#A', 'Action'], 8);
      s += box(602, 20, 148, 60, 'orange', ['#R', 'Result'], 8);
      s += txt(16, 104, 'the context,') + txt(16, 120, 'briefly');
      s += txt(127, 104, 'your goal') + txt(127, 120, 'or job');
      s += txt(201, 104, 'What you did, step by step. Say "I", not "we".') + txt(201, 120, 'This is most of the answer.');
      s += txt(608, 104, 'numbers, the outcome,') + txt(608, 120, 'what you learned');
      return s;
    }
  };

  // Arrowheads shared by every diagram on the page.
  var DEFS = '<svg id="dg-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>' +
    ['', 'good', 'bad', 'blue', 'orange'].map(function (c) {
      return '<marker id="dg-arrow' + (c ? '-' + c : '') + '" viewBox="0 0 10 10" refX="8.6" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto-start-reverse">' +
        '<path class="dg-head' + (c ? ' dg-head-' + c : '') + '" d="M0,0.6 L10,5 L0,9.4 z"/></marker>';
    }).join('') + '</defs></svg>';

  var seq = 0;
  function svg(id) {
    var d = D[id]; if (!d) return '';
    var n = 'dg' + (++seq);
    return '<svg class="dg" viewBox="0 0 ' + d.w + ' ' + d.h + '" role="img" aria-labelledby="' + n + 't ' + n + 'd">' +
      '<title id="' + n + 't">' + esc(d.title) + '</title><desc id="' + n + 'd">' + esc(d.caption) + '</desc>' + d.body() + '</svg>';
  }
  function ensureDefs() {
    if (!document.getElementById('dg-defs')) document.body.insertAdjacentHTML('afterbegin', DEFS);
  }
  // On a narrow screen a wide drawing scrolls sideways inside its frame. Say so until the reader scrolls it.
  var sizer = typeof ResizeObserver === 'function' ? new ResizeObserver(function (entries) {
    entries.forEach(function (e) {
      var c = e.target;
      c.parentNode.classList.toggle('scrolls', c.scrollWidth > c.clientWidth + 4);
    });
  }) : null;
  // Returns a <figure> element for a diagram.
  function figure(id) {
    var d = D[id]; if (!d) return null;
    ensureDefs();
    var f = document.createElement('figure');
    f.className = 'diagram' + (d.narrow ? ' narrow' : '');
    f.innerHTML = '<div class="canvas" tabindex="0" role="group" aria-label="' + esc(d.title) + '">' + svg(id) + '</div>' +
      '<p class="swipe" aria-hidden="true">Scroll sideways to see the whole drawing →</p>' +
      '<figcaption><b>' + esc(d.title) + '.</b> ' + esc(d.caption) + '</figcaption>';
    var c = f.firstChild;
    if (sizer) sizer.observe(c);
    c.addEventListener('scroll', function () { if (c.scrollLeft > 12) f.classList.add('seen'); }, { passive: true });
    return f;
  }
  // The diagram that explains a quiz question, if any.
  function forQuestion(qid) {
    for (var k in D) if (D[k].qs.indexOf(qid) >= 0) return k;
    return null;
  }

  window.DIAGRAMS = { list: D, figure: figure, forQuestion: forQuestion };
})();
