// Diagrams for the study guide, the quiz feedback, and the behavioral page. Original drawings, written as SVG
// so they stay sharp at any size, follow the light or dark theme, and work offline. One engine serves the
// drawings of every role. Each diagram lists the quiz questions it explains (qs), so a missed question can show it.
// Every number in a diagram is an example made up for practice, unless the caption names a standard.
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

  // A small dot, used by the technician drawings.
  function dot(cx, cy, cls, r) { return '<circle class="' + cls + '" cx="' + cx + '" cy="' + cy + '" r="' + (r || 4) + '"/>'; }

  var D = {};
  // ================================================================ from aws-support-prep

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
    qs: ['net-07', 'net-08', 'net-13', 'dops-15', 'net-16', 'net-17', 'net-21', 'lin-26', 'lin-33', 'core-38', 'net-29', 'net-30'],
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
    caption: 'The three digits are the owner, the group, and everyone else, and each is read (4) plus write (2) plus execute (1). chmod 400 lets only the owner read the key. SSH refuses a private key that others can read, with "UNPROTECTED PRIVATE KEY FILE". On the server, sshd ignores ~/.ssh and authorized_keys when other users can write to them, so use 700 and 600.',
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
    qs: ['an-23', 'an-08', 'an-09', 'cloud-13', 'an-24', 'an-18', 'an-19', 'an-22'],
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
    qs: ['an-25', 'strm-18', 'an-16', 'an-26'],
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
    qs: ['llm-02', 'ml-25', 'ml-18', 'ml-21'],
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
    qs: ['spk-17', 'bd-05', 'bd-06', 'bd-07', 'strm-01', 'bd-09', 'bd-16', 'bd-19'],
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
    caption: 'Amazon\'s interview guide calls STAR the cornerstone of its behavioral interviews, with answers of 2 to 3 minutes. The widths are a rule of thumb, not Amazon guidance: keep the setup short, spend most of the time on what you did, and end with a result you can measure.',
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


  // ================================================================ from datacenter-ops-prep

  // ---------------------------------------------------------------- power
  D['power-chain'] = {
    title: 'The power chain, from the utility to the server',
    caption: 'Power steps down in voltage as it moves toward the rack. The generator backs up the utility, and the UPS battery carries the load for the seconds or minutes the generator needs to start. A failure anywhere on a single path drops every rack behind it, which is why paths are duplicated. Voltages are common North American examples; each site differs.',
    w: 760, h: 372,
    qs: ['pw-01', 'pw-14', 'pw-11'],
    body: function () {
      var s = '', r1 = [10, 196, 382, 568], r2 = [10, 162, 314, 466, 618];
      s += txt(10, 18, '*Outside the building and the electrical rooms');
      s += box(r1[0], 30, 170, 64, 'gray', ['*Utility feed', 'from the grid']);
      s += box(r1[1], 30, 170, 64, '', ['*Medium-voltage', '*switchgear', 'for example 34.5 kV']);
      s += box(r1[2], 30, 170, 64, '', ['*Transformer', 'steps down to 480 V']);
      s += box(r1[3], 30, 182, 64, 'blue', ['*Low-voltage switchgear', 'with transfer switch (ATS)']);
      for (var i = 0; i < 3; i++) s += arrow('M' + (r1[i] + 170) + ' 62 H' + (r1[i + 1] - 4));
      s += box(612, 128, 138, 50, 'orange', ['*Generator', 'starts when utility fails']);
      s += arrow('M681 128 V98', 'orange');
      s += arrow('M588 94 V150 H75 V210');
      s += txt(96, 144, 'to the UPS');
      s += txt(10, 200, '*The critical load path');
      s += box(r2[0], 214, 132, 64, 'green', ['*UPS', 'conditions power,', 'bridges with battery']);
      s += box(r2[1], 214, 132, 64, '', ['*PDU', 'transformer and', 'breakers, to 415/240 V']);
      s += box(r2[2], 214, 132, 64, '', ['*RPP or busway', 'branch circuits', 'over the rows']);
      s += box(r2[3], 214, 132, 64, '', ['*Rack PDU', 'power strip in', 'the cabinet']);
      s += box(r2[4], 214, 132, 64, 'purple', ['*IT equipment', 'server power', 'supplies']);
      for (var j = 0; j < 4; j++) s += arrow('M' + (r2[j] + 132) + ' 246 H' + (r2[j + 1] - 4));
      s += box(10, 300, 132, 40, 'yellow', ['*Batteries', 'minutes of runtime']);
      s += path('M76 300 V278');
      s += txt(162, 316, 'Capacity is counted at more than one point: the utility feed, the generators, the UPS, the PDU,');
      s += txt(162, 332, 'and the rack circuit. The smallest usable rating on the path sets what the rack can draw.');
      s += txt(10, 362, 'ATS: automatic transfer switch. UPS: uninterruptible power supply. PDU: power distribution unit. RPP: remote power panel.');
      return s;
    }
  };

  D['power-redundancy'] = {
    title: 'N, N+1, 2N, and 2(N+1)',
    caption: 'N is the number of units the load needs. Here the load needs 3 units of 500 kW each, 1,500 kW in all. Every extra unit raises cost and lowers the share of installed capacity you may use: in 2N, each side may run at no more than 50% so that one side can carry everything. 2(N+1) is often written 2N+1, but some sources use 2N+1 for one spare in total.',
    w: 760, h: 276,
    qs: ['pw-05', 'pw-06', 'pw-07', 'pw-12', 'pw-13', 'cp-11'],
    body: function () {
      var s = '', P = [
        ['N', '3 units installed', 'No spare.', 'One failure drops load.', [[3, 0]], '100%'],
        ['N+1', '4 units installed', 'One spare unit.', 'Survives one failure.', [[3, 1]], '75%'],
        ['2N', '6 units installed', 'Two full systems, A and B.', 'Survives the loss of a side.', [[3, 0], [3, 0]], '50%'],
        ['2(N+1)', '8 units installed', 'Two N+1 systems.', 'A side can fail during upkeep.', [[3, 1], [3, 1]], '37.5%']
      ];
      P.forEach(function (p, i) {
        var x = 6 + i * 188;
        s += rect(x, 8, 180, 260, 'zone solid', 12);
        s += txt(x + 90, 36, '#' + p[0], 'tc') + txt(x + 90, 56, p[1], 'tc');
        p[4].forEach(function (row, ri) {
          var n = row[0] + row[1], two = p[4].length > 1, w = two ? 32 : 34, gap = two ? 5 : 6, total = n * w + (n - 1) * gap, x0 = x + (two ? 97 : 90) - total / 2, y = 76 + ri * 48;
          for (var k = 0; k < n; k++) s += rect(x0 + k * (w + gap), y, w, 34, 'box ' + (k < row[0] ? 'blue' : 'green'), 6);
          if (two) s += txt(x + 8, y + 22, ri ? 'B' : 'A');
        });
        s += txt(x + 90, 190, '~' + p[2], 'tc') + txt(x + 90, 208, '~' + p[3], 'tc');
        s += txt(x + 90, 236, 'Share of installed capacity', 'tc') + txt(x + 90, 254, '*usable for load: ' + p[5], 'tc');
      });
      return s;
    }
  };

  D['power-triangle'] = {
    title: 'kW, kVA, and the 80% rule',
    caption: 'kVA is what the equipment must be sized to carry. kW is the part that does work and that the meter bills. Power factor is kW divided by kVA. For a continuous load, the National Electrical Code limits a circuit to 80% of its breaker rating unless the breaker is listed for 100%.',
    w: 760, h: 250,
    qs: ['dc-02', 'pw-03', 'pw-04'],
    body: function () {
      var s = '';
      s += '<path class="box blue" d="M40 190 H250 V70 Z"/>';
      s += txt(145, 210, '*Real power, kW', 'tc') + txt(145, 226, 'does the work', 'tc');
      s += txt(262, 126, '*Reactive') + txt(262, 142, '*power, kVAR');
      s += txt(118, 112, '*Apparent power, kVA', 'te') + txt(118, 128, 'what the gear carries', 'te');
      s += box(360, 12, 392, 50, '', ['*kW = kVA × power factor', 'a 500 kVA UPS at power factor 0.9 delivers 450 kW']);
      s += box(360, 72, 392, 50, '', ['*Three-phase kVA = volts × amps × 1.732 ÷ 1,000', '1.732 is the square root of 3; volts are line to line']);
      s += box(360, 132, 392, 50, 'orange', ['*Continuous load ≤ 80% of the breaker rating', 'a 30 A circuit carries 24 A all day']);
      s += box(360, 192, 392, 50, 'green', ['*Example: 208 V, three-phase, 30 A circuit', '208 × 24 × 1.732 ÷ 1,000 = 8.6 kVA usable']);
      return s;
    }
  };

  D['power-tiers'] = {
    title: 'Uptime Institute Tier I to IV',
    caption: 'The Tier Standard: Topology rates the design of a site by what it can lose without dropping the IT load. Each tier includes the one below it. A tier is not a measure of uptime percent, and the standard does not use "Tier III+" or similar labels.',
    w: 760, h: 268,
    qs: ['pw-08', 'pw-09'],
    body: function () {
      var s = '', cols = [
        ['Tier I', 'Basic capacity', 'gray', ['N', '1', 'No', 'No']],
        ['Tier II', 'Redundant capacity', 'blue', ['N+1', '1', 'No', 'No']],
        ['Tier III', 'Concurrently', 'green', ['N+1', '1 active, 1 alternate', 'Yes', 'No']],
        ['Tier IV', 'Fault tolerant', 'purple', ['N after any failure', '2 active at once', 'Yes', 'Yes']]
      ], rows = ['Capacity components', 'Distribution paths', 'Planned work without', 'Survives one unplanned'], rows2 = ['', '', 'shutting down IT', 'failure, no IT impact'];
      cols.forEach(function (c, i) {
        var x = 176 + i * 146;
        s += box(x, 8, 138, 56, c[2], ['*' + c[0], c[1], i === 2 ? 'maintainable' : (i === 1 ? 'components' : '')].filter(function (l) { return l !== ''; }));
        c[3].forEach(function (v, r) {
          var good = v === 'Yes', bad = v === 'No';
          s += rect(x, 74 + r * 48, 138, 40, 'box', 8) + txt(x + 69, 99 + r * 48, (good ? '+' : bad ? '!' : '~') + v, 'tc');
        });
      });
      rows.forEach(function (t, r) {
        s += txt(8, (rows2[r] ? 91 : 99) + r * 48, '*' + t);
        if (rows2[r]) s += txt(8, 107 + r * 48, '*' + rows2[r]);
      });
      return s;
    }
  };

  // ---------------------------------------------------------------- cooling
  D['cooling-loop'] = {
    title: 'Where the heat goes: a chilled water plant',
    caption: 'Nearly all the electricity a server draws leaves it as heat. Each loop hands the heat to the next one until it reaches the outside air. A CRAC unit is the short form of the same chain: its own compressor and refrigerant carry the heat to a condenser outside. An economizer skips the chiller when the outside air is cool enough.',
    w: 760, h: 250,
    qs: ['cl-04', 'cl-05', 'cl-09', 'cl-10', 'cl-11'],
    body: function () {
      var s = '', xs = [8, 160, 312, 464, 616], labs = [
        ['purple', '*IT equipment', 'turns power', 'into heat'],
        ['blue', '*CRAH', 'fans blow room air', 'over a water coil'],
        ['', '*Chilled water loop', 'pumps carry heat', 'to the plant'],
        ['green', '*Chiller', 'compressor moves', 'heat between loops'],
        ['orange', '*Cooling tower', 'rejects heat', 'by evaporation']
      ];
      xs.forEach(function (x, i) {
        s += box(x, 40, 136, 70, labs[i][0], labs[i].slice(1));
        if (i < 4) s += arrow('M' + (x + 136) + ' 75 H' + (xs[i + 1] - 4), 'bad');
      });
      s += txt(8, 24, '*Heat moves left to right');
      s += txt(148, 30, 'hot air', 'tc') + txt(300, 30, 'warm water', 'tc') + txt(452, 30, 'warm water', 'tc') + txt(604, 30, 'condenser water', 'tc');
      s += arrow('M532 110 V150 H228 V114', 'blue') + txt(380, 168, 'chilled water returns cold to the CRAH', 'tc');
      s += box(8, 188, 240, 54, 'gray', ['*CRAC (direct expansion, DX)', 'compressor in the unit, condenser outside']);
      s += box(260, 188, 240, 54, 'teal', ['*Economizer', 'uses cool outside air or water directly']);
      s += box(512, 188, 240, 54, 'yellow', ['*Liquid cooling', 'water or coolant at the rack or the chip']);
      return s;
    }
  };

  D['cooling-aisle'] = {
    title: 'Hot aisle and cold aisle',
    caption: 'Racks stand in rows that face each other. Cold air enters the fronts from the cold aisle, and hot exhaust leaves the backs into the hot aisle. Containment is a physical barrier around one of the aisles, so the two air streams do not mix. Mixing wastes cooling: the cooling unit then gets cooler return air and does less work per unit of airflow.',
    w: 760, h: 270,
    qs: ['cl-01', 'dc-11', 'cl-03', 'cl-06', 'cl-12'],
    body: function () {
      var s = '';
      s += rect(4, 206, 752, 40, 'band blue', 6) + txt(380, 231, '*Raised floor: cold supply air under the tiles', 'tc');
      s += rect(4, 6, 752, 34, 'band red', 6) + txt(380, 28, '*Hot return air goes back to the cooling unit', 'tc');
      s += box(14, 56, 96, 150, 'blue', ['*CRAH', 'or CRAC']);
      s += box(214, 76, 86, 130, 'gray', ['*Rack', 'front →']);
      s += box(430, 76, 86, 130, 'gray', ['*Rack', '← front']);
      s += box(646, 76, 86, 130, 'gray', ['*Rack', 'front →']);
      s += rect(300, 76, 130, 130, 'zone blue-o', 6) + txt(365, 100, '*Cold aisle', 'tc') + txt(365, 116, 'fronts face in', 'tc');
      s += txt(160, 100, '*Hot aisle', 'tc') + txt(160, 116, 'backs face in', 'tc');
      s += txt(581, 100, '*Hot aisle', 'tc') + txt(581, 116, 'backs face in', 'tc');
      s += arrow('M62 206 V222 H365 V160', 'blue');
      s += arrow('M352 150 H304', 'blue') + arrow('M378 150 H426', 'blue');
      s += arrow('M210 150 H176 V44', 'bad') + arrow('M520 150 H566 V44', 'bad') + arrow('M642 170 H596 V44', 'bad');
      s += arrow('M150 24 H62 V52', 'bad');
      return s;
    }
  };

  D['cooling-pue'] = {
    title: 'PUE: total facility energy divided by IT energy',
    caption: 'Power usage effectiveness compares everything the site draws with what reaches the IT equipment. A PUE of 1.0 would mean no overhead at all. The Green Grid defined it and ISO/IEC 30134-2 (revised 2026) standardizes it as an annual energy ratio, so one reading on a cold day is not a PUE.',
    w: 760, h: 210,
    qs: ['dc-09', 'cl-08'],
    body: function () {
      var s = '', x = 10, parts = [[1000, 'purple', '*IT equipment', '1,000 kW'], [350, 'blue', '*Cooling', '350 kW'], [100, 'orange', '*Power', '100 kW'], [50, 'gray', '', '50']], scale = 740 / 1500;
      parts.forEach(function (p) {
        var w = p[0] * scale;
        s += box(x, 40, w, 60, p[1], p[2] ? [p[2], p[3]] : [p[3]], 4);
        x += w;
      });
      s += txt(10, 26, '*Total facility power: 1,500 kW');
      s += txt(603, 118, 'UPS and', 'tc') + txt(603, 133, 'transformer losses', 'tc');
      s += txt(720, 118, 'lights,', 'tc') + txt(720, 133, 'offices', 'tc');
      s += path('M10 150 H503') + txt(256, 168, 'IT load', 'tc') + path('M507 150 H750', 'dash') + txt(628, 168, 'overhead: 500 kW', 'tc');
      s += txt(10, 198, '*PUE = 1,500 ÷ 1,000 = 1.50') + txt(280, 198, 'Overhead is 50% of the IT load, and one third of the total.');
      return s;
    }
  };

  // ---------------------------------------------------------------- capacity
  D['capacity-stack'] = {
    title: 'Four numbers that are all called "capacity"',
    caption: 'Always ask which one a figure means. Installed capacity includes the redundant units. Usable capacity is what remains with redundancy kept whole. Contracted capacity is what customers have reserved and can draw at any time. Drawn capacity is what the meters show. Capacity is sold against contracts, not against the meter.',
    w: 760, h: 262,
    qs: ['cp-02', 'cp-03', 'cp-04', 'cp-11'],
    body: function () {
      var s = '', sc = 0.34, x0 = 12;
      s += box(x0, 12, 2000 * sc, 44, 'gray', ['*Installed: 2,000 kW', 'two UPS systems of 1,000 kW each (2N)'], 6);
      s += box(x0, 72, 1000 * sc, 44, 'blue', ['*Usable: 1,000 kW', 'one side can carry all of it'], 6);
      s += box(x0, 132, 850 * sc, 44, 'green', ['*Contracted: 850 kW', 'reserved by customers'], 6);
      s += box(x0, 192, 600 * sc, 44, 'purple', ['*Drawn: 600 kW', 'metered peak'], 6);
      s += path('M' + (x0 + 1000 * sc) + ' 116 V176', 'dash');
      s += txt(x0 + 1000 * sc + 14, 88, '*Reserve: 1,000 kW') + txt(x0 + 1000 * sc + 14, 104, 'not for sale. It is the redundancy.');
      s += txt(x0 + 1000 * sc + 14, 150, '*Available to sell: 150 kW') + txt(x0 + 1000 * sc + 14, 166, 'usable minus contracted,') + txt(x0 + 1000 * sc + 14, 182, 'before any safety margin');
      s += txt(x0 + 600 * sc + 14, 210, '*Contracted but not drawn: 250 kW') + txt(x0 + 600 * sc + 14, 226, 'the customers may still ramp into it');
      s += txt(x0, 254, 'Utilization against usable capacity: contracted 85%, drawn 60%.');
      return s;
    }
  };

  D['capacity-limits'] = {
    title: 'The limit that binds first sets the capacity',
    caption: 'A data hall runs out of power, cooling, or space, and rarely all three together. Here cooling is nearly full, so most of the free floor space and most of the free power cannot be used: that is stranded capacity. A forecast has to track each limit, and the date the first one is reached is the date new capacity is needed.',
    w: 760, h: 226,
    qs: ['cp-01', 'cp-12'],
    body: function () {
      var s = '', rows = [['Power', 0.72, 'blue', '720 of 1,000 kW', ''], ['Cooling', 0.94, 'red', '720 of 766 kW of heat rejection', '!binds first'], ['Space', 0.6, 'green', '120 of 200 cabinet positions', '']];
      rows.forEach(function (r, i) {
        var y = 14 + i * 62;
        s += txt(10, y + 28, '*' + r[0]);
        s += rect(90, y, 480, 44, 'box', 6) + rect(90, y, 480 * r[1], 44, 'box ' + r[2], 6);
        s += txt(90 + 480 * r[1] - 8, y + 27, '*' + Math.round(r[1] * 100) + '%', 'te');
        s += txt(582, y + 20, '~' + r[3]) + (r[4] ? txt(582, y + 38, r[4]) : '');
      });
      s += txt(10, 212, '*Stranded until cooling is added: 234 of the 280 kW and 73 of the 80 positions that are free.');
      return s;
    }
  };

  // ---------------------------------------------------------------- procurement
  D['proc-cycle'] = {
    title: 'Source to contract, then purchase to pay',
    caption: 'Sourcing chooses the supplier and sets the terms. Purchasing then buys against those terms, one order at a time. A procurement analyst supports both halves: spend analysis and bid comparison in the first, order tracking and invoice exceptions in the second, and the supplier scorecard that feeds the next sourcing round.',
    w: 760, h: 254,
    qs: ['pr-01', 'pr-02', 'pr-03', 'pr-06', 'pr-10'],
    body: function () {
      var s = '', a = ['Define the need', 'Research market', 'RFI, RFQ, RFP', 'Evaluate bids', 'Negotiate', 'Contract'], a2 = ['spend analysis', 'supplier list', 'ask in writing', 'score and TCO', 'price and terms', 'MSA and SOW'];
      var b = ['Requisition', 'Purchase order', 'Receipt', 'Invoice', 'Three-way match', 'Payment'], b2 = ['internal request', 'order to supplier', 'goods or service', 'supplier bills', 'PO, receipt, invoice', 'on the agreed terms'];
      s += txt(10, 18, '*Source to contract: choose the supplier and the terms');
      a.forEach(function (t, i) {
        var x = 10 + i * 126;
        s += box(x, 28, 112, 54, i === 3 ? 'blue' : '', ['*' + t, a2[i]]);
        if (i < 5) s += arrow('M' + (x + 112) + ' 55 H' + (x + 122));
      });
      s += arrow('M696 82 V108 H66 V140');
      s += txt(10, 132, '*Purchase to pay: buy against the contract');
      b.forEach(function (t, i) {
        var x = 10 + i * 126;
        s += box(x, 144, 112, 54, i === 4 ? 'green' : '', ['*' + t, b2[i]]);
        if (i < 5) s += arrow('M' + (x + 112) + ' 171 H' + (x + 122));
      });
      s += arrow('M696 198 V226 H388', 'orange') + box(160, 208, 226, 38, 'orange', ['*Supplier scorecard and reviews']);
      s += txt(398, 244, 'on-time delivery, quality, cost, response');
      return s;
    }
  };

  D['proc-match'] = {
    title: 'The three-way match',
    caption: 'Accounts payable pays an invoice only when three records agree: what was ordered, what arrived, and what was billed. A mismatch in quantity or price puts the invoice on hold until someone resolves it. Many "the supplier has not been paid" questions end here.',
    w: 760, h: 200,
    qs: ['pr-07'],
    body: function () {
      var s = '';
      s += box(10, 14, 200, 70, 'blue', ['*Purchase order', '40 rack PDUs at $1,200', 'what was ordered']);
      s += box(10, 112, 200, 70, 'teal', ['*Goods receipt', '36 rack PDUs counted', 'what arrived']);
      s += box(280, 62, 200, 70, 'purple', ['*Invoice', '40 rack PDUs at $1,200', 'what is billed']);
      s += arrow('M210 49 H244 V86 H276') + arrow('M210 147 H244 V108 H276');
      s += arrow('M480 80 H544', 'good') + arrow('M480 114 H544', 'bad');
      s += box(548, 54, 204, 40, 'green', ['*All three agree: pay']);
      s += box(548, 100, 204, 56, 'red', ['*Mismatch: hold', '36 received, 40 billed']);
      return s;
    }
  };

  D['proc-tco'] = {
    title: 'Total cost of ownership: the price is the part you see',
    caption: 'Two bids for the same equipment over 10 years. Bid A has the lower purchase price and the higher total, because it costs more to run and to maintain. Compare bids on the total over the life of the asset, with the same assumptions for every bidder.',
    w: 760, h: 230,
    qs: ['pr-04', 'pr-12', 'pr-13'],
    body: function () {
      var s = '', sc = 0.44, rows = [['Bid A', [[400, 'blue'], [60, 'teal'], [520, 'orange'], [180, 'purple'], [30, 'gray']], '$1,190,000'], ['Bid B', [[460, 'blue'], [60, 'teal'], [380, 'orange'], [120, 'purple'], [30, 'gray']], '$1,050,000']];
      rows.forEach(function (r, i) {
        var x = 70, y = 20 + i * 66;
        s += txt(10, y + 28, '*' + r[0]);
        r[1].forEach(function (p) { s += rect(x, y, p[0] * sc, 44, 'box ' + p[1], 4); if (p[0] >= 100) s += txt(x + p[0] * sc / 2, y + 27, '~$' + p[0] + 'k', 'tc'); x += p[0] * sc; });
        s += txt(x + 10, y + 28, '*' + r[2]);
      });
      var leg = [['blue', 'Purchase price'], ['teal', 'Freight and installation'], ['orange', 'Energy over 10 years'], ['purple', 'Maintenance and parts'], ['gray', 'Disposal']], lx = 70;
      leg.forEach(function (l, i) {
        var x = 70 + (i % 3) * 226, y = 164 + Math.floor(i / 3) * 26;
        s += rect(x, y, 16, 16, 'box ' + l[0], 3) + txt(x + 24, y + 13, '~' + l[1]);
      });
      return s;
    }
  };

  // ---------------------------------------------------------------- supply
  D['supply-incoterms'] = {
    title: 'Incoterms 2020: who does what under six common rules',
    caption: 'An Incoterms rule says where delivery happens, which is where the risk of loss passes from the seller to the buyer, and who pays for carriage, insurance, and customs. It does not say when ownership passes or when payment is due. FOB and CIF are for sea and inland waterway transport only. The 2020 edition has 11 rules; this shows 6.',
    w: 760, h: 330,
    qs: ['su-05', 'su-06', 'su-07', 'pr-11'],
    body: function () {
      var s = '', heads = ['Export', 'Main', 'Cargo', 'Import clearance', 'Unloading at'], heads2 = ['clearance', 'carriage', 'insurance', 'and duties', 'destination'];
      var R = [
        ['EXW', 'B', 'B', '-', 'B', 'B', "at the seller's premises, not loaded"],
        ['FCA', 'S', 'B', '-', 'B', 'B', "when handed to the buyer's carrier"],
        ['FOB', 'S', 'B', '-', 'B', 'B', 'on board the vessel at the origin port'],
        ['CIF', 'S', 'S', 'S', 'B', 'B', 'on board the vessel at the origin port'],
        ['DAP', 'S', 'S', '-', 'B', 'B', 'at the named place, ready to unload'],
        ['DDP', 'S', 'S', '-', 'S', 'B', 'at the named place, ready to unload']
      ];
      heads.forEach(function (h, i) { s += txt(112 + i * 84, 20, '*' + h, 'tc') + txt(112 + i * 84, 36, '*' + heads2[i], 'tc'); });
      s += txt(500, 28, '*Risk passes to the buyer');
      R.forEach(function (r, ri) {
        var y = 48 + ri * 40;
        s += txt(10, y + 22, '#' + r[0]);
        for (var c = 1; c <= 5; c++) {
          var v = r[c], cls = v === 'S' ? 'blue' : v === 'B' ? 'orange' : 'gray';
          s += rect(74 + (c - 1) * 84, y, 76, 32, 'box ' + cls, 6) + txt(112 + (c - 1) * 84, y + 21, v === 'S' ? '*Seller' : v === 'B' ? '*Buyer' : 'not required', 'tc');
        }
        s += txt(500, y + 21, '~' + r[6]);
      });
      s += txt(10, 302, 'Under CIF the seller pays the freight to the destination port, but the risk already passed at the origin port.');
      s += txt(10, 320, 'DPU is the one rule where the seller unloads. CIP is the any-mode rule where the seller must insure.');
      return s;
    }
  };

  D['supply-reorder'] = {
    title: 'Reorder point and safety stock',
    caption: 'Stock falls as it is used and jumps when an order arrives. You order when stock reaches the reorder point, which is the demand expected during the lead time plus the safety stock. Safety stock covers demand that runs high or a delivery that runs late. Here: 20 units a week × 6 weeks + 30 = 150.',
    w: 760, h: 280,
    qs: ['su-03', 'su-04'],
    body: function () {
      var s = '';
      s += path('M70 16 V236 H740');
      s += txt(62, 28, 'units', 'te') + txt(740, 254, 'time', 'te');
      // y: 0 units = 236, 270 units = 30 -> 0.763 px per unit
      function y(u) { return 236 - u * 0.763; }
      s += path('M70 ' + y(30) + ' H740', 'dash') + txt(62, y(30) + 4, '30', 'te') + txt(736, y(30) - 6, '+safety stock', 'te');
      s += path('M70 ' + y(150) + ' H740', 'dash orange') + txt(62, y(150) + 4, '150', 'te') + txt(736, y(150) - 6, '*reorder point', 'te');
      s += path('M90 ' + y(270) + ' L330 ' + y(30) + ' V' + y(270) + ' L570 ' + y(30) + ' V' + y(270) + ' L710 ' + y(130), 'thick blue');
      s += txt(62, y(270) + 4, '270', 'te');
      // order placed when stock hits 150: x = 90 + (270-150)/240*240 = 210
      s += '<circle class="fill-blue" cx="210" cy="' + y(150) + '" r="5"/><circle class="fill-blue" cx="450" cy="' + y(150) + '" r="5"/>';
      s += path('M210 ' + (y(150) + 8) + ' V258') + path('M330 ' + (y(30) + 4) + ' V258');
      s += '<path class="ln ar2" d="M214 250 H326"/>' + txt(270, 270, '*lead time: 6 weeks', 'tc');
      s += txt(206, y(150) - 12, 'order placed', 'te') + txt(338, y(270) + 4, 'order arrives');
      return s;
    }
  };

  D['supply-leadtime'] = {
    title: 'Work back from the date the equipment is needed',
    caption: 'For long-lead equipment the order date is set by the schedule, not by the budget cycle. Start at the date the equipment must be on site and subtract transport, factory testing, manufacturing, and drawing approval. If the order date is already in the past, the choices are to pay to expedite, find another source, re-sequence the work, or move the date. The weeks here are an example, not market data.',
    w: 760, h: 232,
    qs: ['su-01', 'su-02', 'pr-08', 'pr-09'],
    body: function () {
      var s = '', x0 = 20, pw = 12, segs = [[8, 'teal', 'Approve drawings', '8 wk'], [40, 'blue', 'Manufacture', '40 wk'], [2, 'purple', '', ''], [2, 'orange', '', '']], x = x0;
      s += txt(x0, 22, '*Switchgear line-up, needed on site in week 52');
      segs.forEach(function (g) {
        var w = g[0] * pw;
        s += box(x, 36, w, 46, g[1], g[2] ? ['*' + g[2], g[3]] : null, 4);
        x += w;
      });
      s += txt(x0 + 49 * pw, 100, 'factory test, 2 wk', 'tc') + path('M' + (x0 + 49 * pw) + ' 88 V82');
      s += txt(x0 + 53 * pw + 34, 64, 'freight, 2 wk');
      s += path('M' + x0 + ' 30 V150') + txt(x0, 166, '*Order by week 0');
      s += path('M' + (x0 + 52 * pw) + ' 30 V150') + txt(x0 + 52 * pw, 166, '*On site: week 52', 'tc');
      s += '<path class="ln ar2" d="M' + (x0 + 4) + ' 132 H' + (x0 + 52 * pw - 4) + '"/>' + txt(x0 + 26 * pw, 124, 'total lead time: 8 + 40 + 2 + 2 = 52 weeks', 'tc');
      s += txt(x0, 196, 'A 3 week slip in drawing approval moves the on-site date 3 weeks, unless float exists later in the schedule.');
      s += txt(x0, 214, 'Track the supplier by milestone (drawings approved, materials ordered, factory test date), not only by the ship date.');
      return s;
    }
  };

  // ---------------------------------------------------------------- analysis
  D['analysis-join'] = {
    title: 'INNER JOIN and LEFT JOIN on a rack table',
    caption: 'An INNER JOIN keeps only the rows that match in both tables, so a rack with no power reading disappears from the result. A LEFT JOIN keeps every rack and fills the missing reading with NULL. In a capacity report, the rack that vanished is often the one you needed to see.',
    w: 760, h: 236,
    qs: ['dcc-an-06', 'sql-01', 'dcc-an-08'],
    body: function () {
      var s = '';
      function table(x, y, title, cols, rows, w) {
        var o = txt(x, y - 6, '*' + title), cw = w / cols.length;
        o += rect(x, y, w, 22, 'box gray', 4);
        cols.forEach(function (c, i) { o += txt(x + 8 + i * cw, y + 16, '`' + c); });
        rows.forEach(function (r, ri) {
          o += rect(x, y + 22 + ri * 22, w, 22, 'box', 0);
          r.forEach(function (c, i) { o += txt(x + 8 + i * cw, y + 38 + ri * 22, (c === 'NULL' ? '!' : '`') + c); });
        });
        return o;
      }
      s += table(10, 24, 'racks', ['rack_id', 'contracted_kw'], [['R01', '8'], ['R02', '8'], ['R03', '12']], 190);
      s += table(10, 144, 'readings', ['rack_id', 'peak_kw'], [['R01', '5.1'], ['R03', '11.4']], 190);
      s += table(270, 24, 'INNER JOIN: 2 rows', ['rack_id', 'contracted', 'peak'], [['R01', '8', '5.1'], ['R03', '12', '11.4']], 220);
      s += table(520, 24, 'LEFT JOIN: 3 rows', ['rack_id', 'contracted', 'peak'], [['R01', '8', '5.1'], ['R02', '8', 'NULL'], ['R03', '12', '11.4']], 230);
      s += arrow('M204 60 H264');
      s += txt(270, 130, 'R02 has no reading, so it is gone.');
      s += txt(520, 152, 'R02 stays. Its peak is NULL: no meter,');
      s += txt(520, 168, 'a failed poll, or an empty rack.');
      s += txt(270, 206, '`SELECT r.rack_id, r.contracted_kw, d.peak_kw');
      s += txt(270, 224, '`FROM racks r LEFT JOIN readings d ON d.rack_id = r.rack_id;');
      return s;
    }
  };

  // ---------------------------------------------------------------- behavioral
  D['star'] = {
    title: 'A STAR answer, with time where it counts',
    caption: 'STAR is one common way to structure an answer to a behavioral question. The widths are a rule of thumb, not an employer\'s rule: keep the setup short, spend most of the time on what you did, and end with a result you can measure.',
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


  // ================================================================ from technician-prep
  function dot(cx, cy, cls, r) { return '<circle class="' + cls + '" cx="' + cx + '" cy="' + cy + '" r="' + (r || 4) + '"/>'; }

  // ---------------------------------------------------------------- hardware
  D['hw-inside'] = {
    title: 'Inside a 2U two-socket rack server, seen from above',
    caption: 'Air enters at the front, passes the drives, the fans, the processors and memory, and leaves at the rear. Green parts can usually be replaced while the server runs (hot-swap). Blue parts need the server shut down and both power cords removed first. The layout is a typical one: the service manual for the exact model is the authority.',
    w: 760, h: 428,
    qs: ['hw-01','hw-05','hw-06','hw-09','hw-10','hw-12'],
    body: function () {
      var s = '';
      s += rect(10, 34, 740, 304, 'zone solid', 8);
      s += txt(14, 24, '*Front (cold aisle)') + txt(746, 24, '*Rear (hot aisle)', 'te');
      s += box(20, 44, 92, 284, 'green', ['*Drive bays', 'drives in', 'carriers', '', '+hot-swap'], 8);
      s += rect(118, 44, 16, 284, 'box purple', 3);
      s += box(142, 44, 56, 284, 'green', ['*Fans', '', 'one row', 'of 4 to 6', '', '+hot-swap', '+on many', '+models'], 8);
      // memory and processors
      s += box(210, 44, 216, 30, 'blue', ['=Memory modules (DIMMs)'], 6);
      s += box(210, 78, 216, 66, 'blue', ['*Processor 2', 'under a heatsink'], 6);
      s += box(210, 148, 216, 30, 'blue', ['=Memory modules (DIMMs)'], 6);
      s += box(210, 194, 216, 30, 'blue', ['=Memory modules (DIMMs)'], 6);
      s += box(210, 228, 216, 66, 'blue', ['*Processor 1', 'under a heatsink'], 6);
      s += box(210, 298, 216, 30, 'blue', ['=Memory modules (DIMMs)'], 6);
      // rear
      s += box(438, 44, 152, 70, 'blue', ['*Risers with PCIe cards', 'network card, HBA, GPU'], 6);
      s += box(438, 120, 152, 48, 'blue', ['*RAID controller', 'cabled to the backplane'], 6);
      s += box(438, 174, 152, 44, 'gray', ['*BMC', 'on the system board'], 6);
      s += box(438, 224, 152, 48, 'blue', ['*Network card', 'OCP or onboard ports'], 6);
      s += box(438, 278, 152, 50, 'gray', ['*Coin cell and TPM', 'on the system board'], 6);
      s += box(602, 44, 138, 138, 'green', ['*Power supply 1', '', '+hot-swap when', '+redundant'], 8);
      s += box(602, 190, 138, 138, 'green', ['*Power supply 2', '', '+hot-swap when', '+redundant'], 8);
      // labels and airflow
      s += path('M126 328 V352') + txt(126, 366, '~Backplane: the drives plug into it', 'tc');
      s += arrow('M20 392 H740', 'blue') + txt(380, 386, '~Airflow, front to rear', 'tc');
      s += rect(20, 404, 14, 14, 'box green', 3) + txt(40, 416, '~Replace while running, if the manual says hot-swap');
      s += rect(330, 404, 14, 14, 'box blue', 3) + txt(350, 416, '~Shut down and unplug both power cords first');
      return s;
    }
  };

  D['hw-panels'] = {
    title: 'Front and rear of a rack server: what to read before you touch it',
    caption: 'The front shows the health of the whole server and of each drive. The rear shows each power supply and each network port. The identify (UID) light is the same server on both sides: turn it on from the BMC, then find the blue light in the row. Colours and blink patterns differ by vendor, so the manual for the model decides what a pattern means.',
    w: 760, h: 322,
    qs: ['dg-01','dg-02','dg-03','dg-07'],
    body: function () {
      var s = '', i;
      s += txt(10, 20, '*Front');
      s += rect(10, 28, 740, 92, 'box gray', 6);
      s += rect(18, 36, 62, 76, 'box', 4);
      s += dot(34, 52, 'fill-good') + txt(44, 56, 'power');
      s += dot(34, 72, 'fill-bad') + txt(44, 76, 'health');
      s += dot(34, 92, 'fill-blue') + txt(44, 96, 'UID');
      for (i = 0; i < 8; i++) {
        s += rect(90 + i * 72, 36, 66, 76, 'box green', 4);
        s += dot(102 + i * 72, 100, 'fill-good', 3) + dot(114 + i * 72, 100, i === 5 ? 'fill-bad' : 'fill-muted', 3);
        s += txt(123 + i * 72, 62, '~Bay ' + i, 'tc');
      }
      s += rect(670, 36, 72, 76, 'box', 4) + txt(706, 64, 'USB, video', 'tc') + txt(706, 80, 'pull-out tag:', 'tc') + txt(706, 96, 'serial number', 'tc');
      s += path('M474 120 V138') + txt(474, 152, '~Each drive carrier: one activity light, one status light. Amber on bay 5 = that drive has a fault.', 'tc');

      s += txt(10, 186, '*Rear');
      s += rect(10, 194, 740, 92, 'box gray', 6);
      s += box(18, 202, 130, 76, 'green', ['*PSU 1', 'to feed A'], 4) + dot(134, 214, 'fill-good');
      s += box(154, 202, 130, 76, 'green', ['*PSU 2', 'to feed B'], 4) + dot(270, 214, 'fill-good');
      s += box(294, 202, 96, 76, 'teal', ['*BMC port', 'management', 'network'], 4);
      s += box(396, 202, 150, 76, 'blue', ['*Network ports', 'link and activity', 'lights on each'], 4);
      s += box(552, 202, 96, 76, '', ['*PCIe slots', 'on risers'], 4);
      s += box(654, 202, 88, 76, '', ['*UID', 'button and', 'blue light'], 4) + dot(730, 214, 'fill-blue');
      s += txt(380, 308, '~One power cord to each feed. A dark or amber PSU light with the cord in place points at that PSU or its feed.', 'tc');
      return s;
    }
  };

  // ---------------------------------------------------------------- rack
  D['rack-elevation'] = {
    title: 'A rack, front view: positions, weight, and power',
    caption: 'Rack units are numbered from the bottom. One rack unit (1U) is 1.75 inches (44.45 mm) high. Heavy equipment goes low so the rack does not tip, and the network switches usually sit at the top. Two rack PDUs on separate feeds run up the rear, and each server has one cord to each. Blanking panels close empty positions so hot air does not flow back to the front.',
    w: 760, h: 452,
    qs: ['rk-01','rk-02','rk-03','cl-12'],
    body: function () {
      var s = '', top = 28, u = 9.5, bottom = top + 42 * u, n;
      function y(pos) { return bottom - pos * u; }               // top edge of position pos
      function block(from, to, cls) { return rect(232, y(to) + 1, 236, (to - from + 1) * u - 2, 'box ' + cls, 2); }
      s += rect(228, top - 4, 244, 42 * u + 8, 'zone solid', 4);
      [1, 5, 10, 15, 20, 25, 30, 35, 40, 42].forEach(function (k) { s += txt(222, y(k) + u - 1, 'U' + k, 'te'); });
      s += block(42, 42, 'purple') + block(41, 41, 'purple') + block(40, 40, 'gray');
      s += block(38, 39, 'yellow');
      for (n = 21; n <= 37; n++) s += block(n, n, 'blue');
      for (n = 9; n <= 19; n += 2) s += block(n, n + 1, 'teal');
      s += block(5, 8, 'orange') + block(1, 4, 'orange');
      // PDUs
      s += rect(176, top, 14, 42 * u, 'box blue', 3) + txt(183, top + 42 * u + 16, '*PDU A', 'tc');
      s += rect(478, top, 14, 42 * u, 'box orange', 3) + txt(485, top + 42 * u + 16, '*PDU B', 'tc');
      s += path('M232 ' + (y(30) + 5) + ' H190', 'blue') + path('M468 ' + (y(30) + 5) + ' H478', 'orange');
      // right-hand labels
      function note(from, to, ls) {
        var a = y(to) + 2, b = y(from - 1) - 2, m = (a + b) / 2;
        s += path('M500 ' + a + ' H508 V' + b + ' H500') + path('M508 ' + m + ' H520');
        ls.forEach(function (l, i) { s += txt(526, m + 4 + (i - (ls.length - 1) / 2) * 15, l); });
      }
      note(40, 42, ['*Switches and cable manager', 'top-of-rack and management']);
      note(38, 39, ['*Blanking panels', 'close empty positions']);
      note(21, 37, ['*1U servers', 'one position each', 'one cord to PDU A, one to PDU B']);
      note(9, 20, ['*2U servers', 'two positions each']);
      note(1, 8, ['*4U storage or GPU chassis', 'heaviest at the bottom']);
      // side view
      s += txt(10, 44, '*Side view');
      s += box(44, 60, 86, 40, 'blue', ['=Server'], 4);
      s += arrow('M8 80 H40', 'blue') + arrow('M134 80 H166', 'bad');
      s += txt(10, 122, '~Front: cold aisle') + txt(10, 138, '~cool air in');
      s += txt(10, 162, '~Rear: hot aisle') + txt(10, 178, '~warm air out,') + txt(10, 194, '~power and cables');
      s += txt(10, 240, '*Loading') + txt(10, 258, '~Fill from the') + txt(10, 274, '~bottom up.') + txt(10, 296, '~Pull out one') + txt(10, 312, '~server at a time.');
      return s;
    }
  };

  D['power-ab'] = {
    title: 'Two power feeds: why each server has a cord to A and a cord to B',
    caption: 'Each feed has its own path from the utility and UPS to its own rack PDU. A server with two power supplies takes one cord from each, so losing one whole feed leaves it running on the other. Two cords in the same PDU give no protection against losing that feed. Before you pull a cord, check which power supply and which feed it is, and that the other one is healthy.',
    w: 760, h: 186,
    qs: ['rk-08','pw-12','rk-06','pw-04'],
    body: function () {
      var s = '';
      s += box(10, 20, 120, 50, 'gray', ['*Utility and', 'generator A']) + arrow('M130 45 H156', 'blue');
      s += box(160, 20, 110, 50, 'blue', ['*UPS A']) + arrow('M270 45 H296', 'blue');
      s += box(300, 20, 130, 50, 'blue', ['*Rack PDU A', 'feed A']) + arrow('M430 45 H486', 'blue');
      s += box(10, 116, 120, 50, 'gray', ['*Utility and', 'generator B']) + arrow('M130 141 H156', 'orange');
      s += box(160, 116, 110, 50, 'orange', ['*UPS B']) + arrow('M270 141 H296', 'orange');
      s += box(300, 116, 130, 50, 'orange', ['*Rack PDU B', 'feed B']) + arrow('M430 141 H486', 'orange');
      s += rect(480, 10, 270, 166, 'zone solid', 10) + txt(615, 98, '*Server', 'tc');
      s += box(490, 20, 120, 50, 'green', ['*Power supply 1']);
      s += box(490, 116, 120, 50, 'green', ['*Power supply 2']);
      s += txt(622, 40, '~either one alone') + txt(622, 56, '~can carry the load');
      s += txt(622, 136, '~1+1 redundancy');
      return s;
    }
  };

  // ---------------------------------------------------------------- workflow
  D['bf-workflow'] = {
    title: 'Break-fix, from ticket to closed',
    caption: 'The replacement itself is one step of eight. The steps before it make sure you work on the right server with the right part, and the steps after it prove the fault is gone and leave a record. If anything does not match the ticket or the procedure, stop and ask before you go on.',
    w: 760, h: 236,
    qs: ['dg-08','dg-09','sf-12'],
    body: function () {
      var s = '', a = [
        ['*1 Read the ticket', 'host, serial number,', 'rack and U, the fault'],
        ['*2 Find the server', 'match the serial number,', 'turn on the UID light'],
        ['*3 Read the evidence', 'event log, LEDs,', 'which part, which slot'],
        ['*4 Confirm it is safe', 'approved, host drained,', 'right part in hand']
      ], b = [
        ['*5 Replace the part', 'ESD strap, follow the', 'procedure step by step'],
        ['*6 Verify', 'LEDs, event log, system', 'sees the part, rebuild runs'],
        ['*7 Record', 'serial numbers out and in,', 'what you did, the result'],
        ['*8 Close or hand over', 'return the failed part,', 'say what is still open']
      ];
      a.forEach(function (l, i) {
        s += box(10 + i * 188, 16, 176, 76, i < 3 ? 'blue' : 'orange', l);
        if (i < 3) s += arrow('M' + (186 + i * 188) + ' 54 H' + (194 + i * 188));
      });
      s += arrow('M662 92 V118 H98 V140');
      b.forEach(function (l, i) {
        s += box(10 + i * 188, 144, 176, 76, i === 0 ? 'green' : i === 1 ? 'teal' : 'gray', l);
        if (i < 3) s += arrow('M' + (186 + i * 188) + ' 182 H' + (194 + i * 188));
      });
      return s;
    }
  };

  // ---------------------------------------------------------------- storage
  D['raid-levels'] = {
    title: 'RAID levels: how many drives can fail',
    caption: 'RAID 0 has no protection. RAID 1 and RAID 10 keep a copy of everything. RAID 5 keeps one drive of parity and RAID 6 keeps two. An array is degraded as soon as one drive has failed. It still works, but RAID 5 is then one more failure, or one wrong pull, away from losing the data, while RAID 6 survives one more.',
    w: 760, h: 250,
    qs: ['dct-st-01','dct-st-02','dct-st-03','dct-st-04'],
    body: function () {
      var s = '', cols = [
        ['RAID 0', 'striping', ['D', 'D'], 'gray', ['*2 drives or more', '!survives 0 failures', 'usable: all drives']],
        ['RAID 1', 'mirror', ['D', 'C'], 'blue', ['*2 drives', '+survives 1 failure', 'usable: 1 drive']],
        ['RAID 5', 'single parity', ['D', 'D', 'P'], 'green', ['*3 drives or more', '+survives 1 failure', 'usable: n - 1 drives']],
        ['RAID 6', 'double parity', ['D', 'D', 'P', 'P'], 'teal', ['*4 drives or more', '+survives 2 failures', 'usable: n - 2 drives']],
        ['RAID 10', 'striped mirrors', ['D', 'C', 'D', 'C'], 'purple', ['*4 drives or more', '+1 per mirror pair', 'usable: half']]
      ];
      cols.forEach(function (c, i) {
        var x0 = 8 + i * 150, w = 142, n = c[2].length, dw = 26, gap = 6, start = x0 + (w - (n * dw + (n - 1) * gap)) / 2;
        s += rect(x0, 10, w, 230, 'box', 10);
        s += txt(x0 + w / 2, 34, '*' + c[0], 'tc') + txt(x0 + w / 2, 50, c[1], 'tc');
        c[2].forEach(function (k, j) {
          s += box(start + j * (dw + gap), 64, dw, 70, k === 'D' ? c[3] : k === 'P' ? 'orange' : 'gray', ['*' + k], 5);
        });
        s += txt(x0 + w / 2, 152, 'D data · ' + (c[2].indexOf('P') >= 0 ? 'P parity' : c[2].indexOf('C') >= 0 ? 'C copy' : 'no copy'), 'tc');
        s += lines(x0 + w / 2, 200, c[4]);
      });
      return s;
    }
  };

  // ---------------------------------------------------------------- diagnosis
  D['diag-memory'] = {
    title: 'A memory error in the event log: what to do',
    caption: 'A correctable error was fixed by ECC and the server kept running. Count them: a few are logged and watched, and a DIMM that keeps producing them is replaced under the site\'s threshold. An uncorrectable error could not be fixed, so the server usually halts or restarts, and the DIMM the log names is replaced. If the error returns, swap two DIMMs to learn whether the fault follows the DIMM or stays with the slot.',
    w: 760, h: 344,
    qs: ['dg-04','dg-05','dg-11'],
    body: function () {
      var s = '';
      s += box(250, 10, 260, 44, 'gray', ['*The log reports a memory error', 'note the DIMM slot it names']);
      s += path('M380 54 V70') + arrow('M380 70 H180 V92') + arrow('M380 70 H580 V92');
      s += box(40, 96, 280, 48, 'blue', ['*Correctable (CE)', 'ECC fixed it, the server keeps running']);
      s += box(440, 96, 280, 48, 'red', ['*Uncorrectable (UE)', 'not fixed: halt, restart, or a crashed job']);
      s += arrow('M110 144 V170') + arrow('M250 144 V170') + arrow('M580 144 V170');
      s += box(20, 174, 170, 56, '', ['*A few, then quiet', 'record it and', 'keep watching']);
      s += box(196, 174, 170, 56, 'orange', ['*Many, or rising', 'over the threshold:', 'plan a replacement']);
      s += box(440, 174, 280, 56, 'orange', ['*Replace the named DIMM', 'shut down, unplug, ESD strap, same part number']);
      s += arrow('M281 230 V262 H330') + arrow('M580 230 V262 H430');
      s += box(330, 244, 100, 40, 'teal', ['*Verify', 'log is clean']);
      s += arrow('M380 284 V302');
      s += box(60, 304, 640, 34, 'gray', ['=Error is back? Swap two DIMMs. It follows the DIMM: bad DIMM. It stays with the slot: slot, board, or processor.']);
      return s;
    }
  };

  D['diag-link'] = {
    title: 'A network port with no link: change one thing at a time',
    caption: 'Work from the cheapest check to the most disruptive. Check the label and the seating first, then clean and inspect a fiber connector, then swap the cable, the transceiver, and the port, one at a time, and look at the link light after each change. The part whose swap fixes the link is the faulty part. If nothing changes, the far end or the switch configuration is next, which is usually someone else\'s to check.',
    w: 760, h: 300,
    qs: ['dct-cl-01','dct-cl-02','dct-cl-03','rk-15'],
    body: function () {
      var s = '', st = [
        ['*1 Right port?', 'read both labels,', 'reseat both ends'],
        ['*2 Fiber: inspect', 'and clean, check', 'transmit to receive'],
        ['*3 Swap the cable', 'known good one,', 'same type'],
        ['*4 Swap the optic', 'same type and', 'speed, both ends'],
        ['*5 Try another port', 'on the card or', 'the switch']
      ];
      s += box(250, 8, 260, 40, 'gray', ['*No link light, or the link keeps dropping']);
      s += arrow('M380 48 V70 H80 V86');
      st.forEach(function (l, i) {
        s += box(10 + i * 150, 90, 140, 70, 'blue', l);
        if (i < 4) s += arrow('M' + (150 + i * 150) + ' 125 H' + (158 + i * 150));
        s += arrow('M' + (80 + i * 150) + ' 160 V192', 'good');
      });
      s += box(10, 196, 740, 40, 'green', ['*Link is up after a change: that part was the fault. Record it and put the bad part aside, labelled.']);
      s += arrow('M750 125 H756 V264 H642', 'bad');
      s += box(120, 246, 520, 44, 'orange', ['*Still down after all five', 'far end, switch port setting, or the patch panel: escalate with what you tried']);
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
      '<figcaption><b>' + esc(d.title) + (/[?!]$/.test(d.title) ? '' : '.') + '</b> ' + esc(d.caption) + '</figcaption>';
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
