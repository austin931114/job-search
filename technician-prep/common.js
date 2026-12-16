// Shared helpers for all practice pages. Progress is saved in this browser only (localStorage).
// The pages send nothing anywhere. Video thumbnails load from YouTube's image server when shown.
(function () {
  var KEY = 'technicianPrep.v1';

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
      ['behavioral.html', 'Behavioral drill']
    ];
    var h = '<a class="brand" href="index.html">Data center technician prep</a><nav aria-label="Pages">';
    pages.forEach(function (p) {
      h += '<a href="' + p[0] + '"' + (p[0] === here ? ' class="here" aria-current="page"' : '') + '>' + p[1] + '</a>';
    });
    h += '</nav>';
    var header = document.createElement('header');
    header.className = 'top';
    header.innerHTML = h;
    document.body.insertBefore(header, document.body.firstChild);
  }

  // Study guide sections for each quiz topic. The guide is numbered in study order:
  // section 7 is hiring stages and behavior, which has no quiz topic.
  var TOPICS = {
    'hardware': { anchor: 'hw', name: 'Server hardware and parts', n: 1, tier: 'more' },
    'diag': { anchor: 'diag', name: 'Fault diagnosis', n: 2, tier: 'more' },
    'safety': { anchor: 'safe', name: 'Safety and procedure', n: 3, tier: 'more' },
    'storage': { anchor: 'stor', name: 'Drives and RAID', n: 4, tier: 'more' },
    'rack': { anchor: 'rack', name: 'Rack, power, and cabling', n: 5, tier: 'more' },
    'linuxnet': { anchor: 'cli', name: 'Linux and network commands', n: 6, tier: 'less' }
  };
  // How much a part matters for a first interview. The start page gives the reasons.
  var TIERS = { more: 'More important', less: 'Less important', skip: 'Can skip' };
  function tierTag(t) { return '<span class="tier tier-' + t + '">' + TIERS[t] + '</span>'; }

  // A readable name for a source link: the publisher of the page.
  var SITES = {
    'www.dell.com': 'Dell documentation',
    'dl.dell.com': 'Dell documentation',
    'support.hpe.com': 'HPE documentation',
    'www.hpe.com': 'HPE',
    'www.supermicro.com': 'Supermicro documentation',
    'pubs.lenovo.com': 'Lenovo documentation',
    'support.xfusion.com': 'xFusion documentation',
    'support.huawei.com': 'Huawei documentation',
    'www.opencompute.org': 'Open Compute Project',
    'www.intel.com': 'Intel',
    'www.dmtf.org': 'DMTF Redfish',
    'redfish.dmtf.org': 'DMTF Redfish',
    'man7.org': 'Linux man page',
    'www.man7.org': 'Linux man page',
    'linux.die.net': 'Linux man page',
    'manpages.debian.org': 'Debian man page',
    'manpages.ubuntu.com': 'Ubuntu man page',
    'www.kernel.org': 'Linux kernel documentation',
    'docs.kernel.org': 'Linux kernel documentation',
    'www.smartmontools.org': 'smartmontools',
    'docs.broadcom.com': 'Broadcom documentation',
    'docs.redhat.com': 'Red Hat documentation',
    'access.redhat.com': 'Red Hat documentation',
    'www.osha.gov': 'OSHA',
    'www.cdc.gov': 'CDC NIOSH',
    'www.esda.org': 'EOS/ESD Association',
    'www.nfpa.org': 'NFPA',
    'csrc.nist.gov': 'NIST',
    'nvlpubs.nist.gov': 'NIST',
    'www.hse.gov.uk': 'UK Health and Safety Executive',
    'www.comptia.org': 'CompTIA',
    'www.thefoa.org': 'Fiber Optic Association',
    'www.flukenetworks.com': 'Fluke Networks',
    'www.cisco.com': 'Cisco documentation',
    'www.arista.com': 'Arista documentation',
    'www.juniper.net': 'Juniper documentation',
    'docs.nvidia.com': 'NVIDIA documentation',
    'www.ieee802.org': 'IEEE 802',
    'tiaonline.org': 'TIA',
    'www.ashrae.org': 'ASHRAE',
    'uptimeinstitute.com': 'Uptime Institute',
    'journal.uptimeinstitute.com': 'Uptime Institute',
    'www.amazon.jobs': 'Amazon jobs',
    'amazon.jobs': 'Amazon jobs',
    'datatracker.ietf.org': 'IETF RFC',
    'www.rfc-editor.org': 'IETF RFC'
  };
  function sourceLabel(url) {
    var m = /^https?:\/\/([^\/]+)(\/[^?#]*)?/.exec(url || '');
    if (!m) return url;
    var host = m[1];
    return SITES[host] || host.replace(/^www\./, '');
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
