// Shared helpers for all practice pages. Progress is saved in this browser only (localStorage).
// The pages send nothing anywhere. Video thumbnails load from YouTube's image server when shown.
(function () {
  var KEY = 'solutionsPrep.v1';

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
      ['technical.html', 'Quiz'],
      ['simulation.html', 'Scenarios'],
      ['behavioral.html', 'Behavioral']
    ];
    var h = '<a class="brand" href="index.html">Solutions and success prep</a><nav aria-label="Pages">';
    pages.forEach(function (p) {
      h += '<a href="' + p[0] + '"' + (p[0] === here ? ' class="here" aria-current="page"' : '') + '>' + p[1] + '</a>';
    });
    h += '</nav>';
    var header = document.createElement('header');
    header.className = 'top';
    header.innerHTML = h;
    document.body.insertBefore(header, document.body.firstChild);
  }

  // Study guide sections for each quiz topic. Section 5 is values and behavioral answers, which has no quiz topic.
  var TOPICS = {
    'discovery': { anchor: 'disc', name: 'Discovery and qualification', n: 1, tier: 'more' },
    'demo': { anchor: 'demo', name: 'Demos, proof of value, and objections', n: 2, tier: 'more' },
    'cs': { anchor: 'cs', name: 'Customer success and onboarding', n: 3, tier: 'more' },
    'api': { anchor: 'api', name: 'APIs and integrations', n: 4, tier: 'more' },
    'sql': { anchor: 'sql', name: 'SQL and scripting', n: 6, tier: 'less' },
    'obs': { anchor: 'obs', name: 'Logs and observability', n: 7, tier: 'less' },
    'devsecops': { anchor: 'devsecops', name: 'DevSecOps and CI/CD', n: 8, tier: 'less' },
    'dsml': { anchor: 'dsml', name: 'Data science platform', n: 9, tier: 'less' },
    'products': { anchor: 'products', name: 'Other employers\' products', n: 10, tier: 'less' }
  };
  // "Every role" topics are tested whatever the employer. "By employer" topics matter for one or two employers.
  var TIERS = { more: 'Every role', less: 'By employer', skip: 'Optional' };
  function tierTag(t) { return '<span class="tier tier-' + t + '">' + TIERS[t] + '</span>'; }

  // A readable name for a source link: the site that published it.
  var SITES = {
    'handbook.gitlab.com': 'GitLab handbook',
    'docs.gitlab.com': 'GitLab documentation',
    'about.gitlab.com': 'GitLab',
    'help.sumologic.com': 'Sumo Logic documentation',
    'www.sumologic.com': 'Sumo Logic',
    'doc.dataiku.com': 'Dataiku documentation',
    'knowledge.dataiku.com': 'Dataiku knowledge base',
    'www.dataiku.com': 'Dataiku',
    'support.outreach.io': 'Outreach support',
    'www.outreach.io': 'Outreach',
    'developers.outreach.io': 'Outreach developer docs',
    'docs.affirm.com': 'Affirm documentation',
    'www.affirm.com': 'Affirm',
    'support.ramp.com': 'Ramp support',
    'docs.ramp.com': 'Ramp developer docs',
    'ramp.com': 'Ramp',
    'docs.oracle.com': 'Oracle NetSuite documentation',
    'www.netsuite.com': 'Oracle NetSuite',
    'rescale.com': 'Rescale',
    'docs.rescale.com': 'Rescale documentation',
    'help.sap.com': 'SAP Help',
    'help.salesforce.com': 'Salesforce Help',
    'trailhead.salesforce.com': 'Salesforce Trailhead',
    'www.se.com': 'Schneider Electric',
    'dora.dev': 'DORA',
    'opentelemetry.io': 'OpenTelemetry',
    'www.postgresql.org': 'PostgreSQL documentation',
    'docs.python.org': 'Python documentation',
    'developer.mozilla.org': 'MDN Web Docs',
    'datatracker.ietf.org': 'IETF RFC',
    'www.rfc-editor.org': 'IETF RFC',
    'oauth.net': 'OAuth',
    'docs.oasis-open.org': 'OASIS standard',
    'meddicc.com': 'MEDDICC',
    'support.gitlab.com': 'GitLab Support',
    'gitlab.com': 'GitLab handbook source',
    'www.sec.gov': 'SEC filing',
    'www.gnu.org': 'GNU manual',
    'posthog.com': 'PostHog handbook',
    'help.surveymonkey.com': 'SurveyMonkey help',
    'attack.mitre.org': 'MITRE ATT&CK',
    'curl.se': 'curl documentation',
    'jqlang.org': 'jq manual',
    'openid.net': 'OpenID',
    'docs.open-mpi.org': 'Open MPI documentation',
    'slurm.schedmd.com': 'Slurm documentation',
    'learning.sap.com': 'SAP Learning',
    'userapps.support.sap.com': 'SAP knowledge base',
    'iccwbo.org': 'ICC',
    'se.com': 'Schneider Electric',
    'www.youtube.com': 'YouTube'
  };
  function sourceLabel(url) {
    var m = /^https?:\/\/([^\/]+)(\/[^?#]*)?/.exec(url || '');
    if (!m) return url;
    if (m[1] === 'www.sumologic.com' && /^\/help\//.test(m[2] || '')) return 'Sumo Logic documentation';
    return SITES[m[1]] || m[1].replace(/^www\./, '');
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
    box.appendChild(el('p', { 'class': 'learn-note' }, tierTag('skip') + ' <span>Open a page only when a quiz answer surprises you.</span>'));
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
