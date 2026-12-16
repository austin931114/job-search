// Shared helpers for all practice pages. Progress is saved in this browser only (localStorage).
// The pages send nothing anywhere. Video thumbnails load from YouTube's image server when shown.
(function () {
  var KEY = 'awsSupportPrep.v1';

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; }
  }
  function save(state) {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* storage may be blocked */ }
  }
  function update(fn) { var s = load(); fn(s); save(s); return s; }

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  // Escape, then turn `code` into <code>.
  function fmt(s) {
    return esc(s).replace(/`([^`]+)`/g, '<code>$1</code>');
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function el(tag, attrs, html) {
    var e = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      if (k === 'class') e.className = attrs[k];
      else if (k.indexOf('on') === 0) e.addEventListener(k.slice(2), attrs[k]);
      else e.setAttribute(k, attrs[k]);
    });
    if (html != null) e.innerHTML = html;
    return e;
  }
  function copyText(text, btn) {
    function done() {
      if (!btn) return;
      var old = btn.textContent;
      btn.textContent = 'Copied';
      setTimeout(function () { btn.textContent = old; }, 1500);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) { alert('Copy failed. Select the text and copy it by hand.'); }
      document.body.removeChild(ta);
    }
  }
  function today() {
    var d = new Date();
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return d.getFullYear() + '-' + p(d.getMonth() + 1) + '-' + p(d.getDate()) + ' ' + p(d.getHours()) + ':' + p(d.getMinutes());
  }

  function nav(here) {
    var pages = [
      ['index.html', 'Start'],
      ['cheatsheet.html', 'Study guide'],
      ['glossary.html', 'Terms'],
      ['technical.html', 'Technical quiz'],
      ['simulation.html', 'Work simulation'],
      ['workstyles.html', 'Work styles']
    ];
    var h = '<a class="brand" href="index.html">AWS support prep</a><nav aria-label="Pages">';
    pages.forEach(function (p) {
      h += '<a href="' + p[0] + '"' + (p[0] === here ? ' class="here" aria-current="page"' : '') + '>' + p[1] + '</a>';
    });
    h += '</nav>';
    var header = document.createElement('header');
    header.className = 'top';
    header.innerHTML = h;
    document.body.insertBefore(header, document.body.firstChild);
  }

  // Study guide sections for each quiz topic. The guide is numbered in order of importance:
  // sections 3 and 4 are the Leadership Principles and support practice, which have no quiz topic.
  var TOPICS = {
    'networking': { anchor: 'net', name: 'Networking', n: 1, tier: 'more' },
    'linux': { anchor: 'linux', name: 'Linux', n: 2, tier: 'more' },
    'bigdata': { anchor: 'bd', name: 'Big data', n: 5, tier: 'more' },
    'analytics': { anchor: 'an', name: 'Analytics', n: 6, tier: 'less' },
    'aiml': { anchor: 'ml', name: 'AI and machine learning', n: 7, tier: 'less' },
    'databases': { anchor: 'db', name: 'Databases', n: 8, tier: 'less' },
    'aws-core': { anchor: 'core', name: 'AWS core', n: 9, tier: 'less' }
  };
  // How much a part matters with one day to study. The start page gives the reasons.
  var TIERS = { more: 'More important', less: 'Less important', skip: 'Can skip' };
  function tierTag(t) { return '<span class="tier tier-' + t + '">' + TIERS[t] + '</span>'; }

  // A readable name for a source link: the site, plus the AWS service when there is one.
  var SITES = {
    'docs.aws.amazon.com': 'AWS documentation',
    'aws.amazon.com': 'AWS',
    'repost.aws': 'AWS re:Post',
    'man7.org': 'Linux man page',
    'www.man7.org': 'Linux man page',
    'datatracker.ietf.org': 'IETF RFC',
    'www.rfc-editor.org': 'IETF RFC',
    'www.ietf.org': 'IETF RFC',
    'spark.apache.org': 'Apache Spark docs',
    'hadoop.apache.org': 'Apache Hadoop docs',
    'cwiki.apache.org': 'Apache Hive wiki',
    'hive.apache.org': 'Apache Hive docs',
    'developer.mozilla.org': 'MDN Web Docs',
    'pubmed.ncbi.nlm.nih.gov': 'PubMed',
    'www.aboutamazon.com': 'About Amazon',
    'atoz.amazon': 'Amazon A to Z',
    'skillbuilder.aws': 'AWS Skill Builder',
    'www.youtube.com': 'YouTube'
  };
  var SERVICES = {
    'route53': 'Route 53', 'amazons3': 'Amazon S3', 'iam': 'IAM', 'vpc': 'Amazon VPC', 'awsec2': 'Amazon EC2',
    'elasticloadbalancing': 'Elastic Load Balancing', 'amazonrds': 'Amazon RDS', 'amazondynamodb': 'DynamoDB',
    'redshift': 'Amazon Redshift', 'athena': 'Amazon Athena', 'glue': 'AWS Glue', 'streams': 'Kinesis Data Streams',
    'firehose': 'Amazon Data Firehose', 'opensearch-service': 'OpenSearch Service', 'sagemaker': 'SageMaker AI',
    'bedrock': 'Amazon Bedrock', 'emr': 'Amazon EMR', 'lambda': 'AWS Lambda', 'awscloudtrail': 'CloudTrail',
    'amazoncloudwatch': 'CloudWatch', 'wellarchitected': 'Well-Architected', 'awssupport': 'AWS Support',
    'ebs': 'Amazon EBS', 'dms': 'AWS DMS', 'amazoncloudfront': 'CloudFront', 'whitepapers': 'AWS whitepaper',
    'kms': 'AWS KMS', 'aws-certification': 'AWS Certification', 'general': 'AWS General Reference',
    'organizations': 'AWS Organizations', 'systems-manager': 'Systems Manager', 'linux': 'Amazon Linux'
  };
  function sourceLabel(url) {
    var m = /^https?:\/\/([^\/]+)(\/[^?#]*)?/.exec(url || '');
    if (!m) return url;
    var host = m[1], site = SITES[host] || host.replace(/^www\./, '');
    if (host === 'docs.aws.amazon.com') {
      var seg = ((m[2] || '').split('/')[1] || '').toLowerCase();
      if (SERVICES[seg]) return site + ' · ' + SERVICES[seg];
    }
    return site;
  }

  function fmtDur(sec) {
    if (!sec) return '';
    sec = Math.round(sec);
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    function p(n) { return (n < 10 ? '0' : '') + n; }
    return h ? h + ':' + p(m) + ':' + p(s) : m + ':' + p(s);
  }

  // A video card. The thumbnail is the only thing loaded from outside, and only when it scrolls into view.
  function videoCard(v) {
    var url = 'https://www.youtube.com/watch?v=' + encodeURIComponent(v.id) + (v.start ? '&t=' + v.start + 's' : '');
    var year = v.published ? v.published.slice(0, 4) : '';
    var a = el('a', { 'class': 'vcard', href: url, target: '_blank', rel: 'noopener' });
    a.innerHTML =
      '<div class="thumb"><img loading="lazy" decoding="async" referrerpolicy="no-referrer" alt="" src="https://i.ytimg.com/vi/' + esc(v.id) + '/hqdefault.jpg">' +
      '<span class="play" aria-hidden="true"></span>' + (v.seconds ? '<span class="dur">' + fmtDur(v.seconds) + '</span>' : '') + '</div>' +
      '<div class="meta"><span class="vt">' + esc(v.title) + '</span>' +
      '<span class="vc">' + esc(v.channel) + (year ? ' · ' + year : '') + (v.start ? ' · starts at ' + fmtDur(v.start) : '') + '</span>' +
      (v.why ? '<span class="vw">' + esc(v.why) + '</span>' : '') + '</div>';
    var img = a.querySelector('img');
    img.addEventListener('error', function () { img.remove(); });
    return a;
  }
  function docItem(d) {
    var li = el('li');
    li.innerHTML = '<a href="' + esc(d.url) + '" target="_blank" rel="noopener"><span class="rt">' + esc(d.title) + '</span>' +
      '<span class="rs">' + esc(d.site || sourceLabel(d.url)) + '</span>' + (d.why ? '<span class="rw">' + esc(d.why) + '</span>' : '') + '</a>';
    return li;
  }
  // Videos and reading for one study guide section, from data/media.js.
  function media(key) {
    var M = (window.MEDIA || {})[key];
    var box = document.createDocumentFragment();
    if (!M) return box;
    box.appendChild(el('p', { 'class': 'learn-note' }, tierTag('skip') + ' <span>Open a video or a page only when a quiz answer surprises you.</span>'));
    if (M.videos && M.videos.length) {
      box.appendChild(el('h3', { 'class': 'part-title' }, 'Watch'));
      var g = el('div', { 'class': 'media-grid' });
      M.videos.forEach(function (v) { g.appendChild(videoCard(v)); });
      box.appendChild(g);
    }
    if (M.docs && M.docs.length) {
      box.appendChild(el('h3', { 'class': 'part-title' }, 'Read more'));
      var ul = el('ul', { 'class': 'refs' });
      M.docs.forEach(function (d) { ul.appendChild(docItem(d)); });
      box.appendChild(ul);
    }
    return box;
  }

  // Fill every [data-diagram] and [data-media] placeholder on the page.
  function mount(root) {
    root = root || document;
    Array.prototype.forEach.call(root.querySelectorAll('[data-diagram]'), function (n) {
      var f = window.DIAGRAMS && window.DIAGRAMS.figure(n.getAttribute('data-diagram'));
      if (f) n.parentNode.replaceChild(f, n);
    });
    Array.prototype.forEach.call(root.querySelectorAll('[data-media]'), function (n) {
      n.appendChild(media(n.getAttribute('data-media')));
    });
  }

  window.Prep = {
    load: load, save: save, update: update, esc: esc, fmt: fmt, shuffle: shuffle, el: el, copyText: copyText,
    today: today, nav: nav, TOPICS: TOPICS, TIERS: TIERS, tierTag: tierTag, sourceLabel: sourceLabel, fmtDur: fmtDur, media: media, mount: mount
  };
})();
